.PHONY: all install format format-check analyze lint js css font site test test-ci fix upgrade check-upgrade clean veryclean

NODE_MODULES := $(CURDIR)/node_modules/.bin

all: format-check analyze js css test

install:
	npm ci

js: dist/sequence-diagram-min.js dist/sequence-diagram-raphael-min.js dist/sequence-diagram-snap-min.js
css: dist/sequence-diagram-min.css font
font: dist/danielbd.woff2 dist/danielbd.woff

clean:
	-rm -rf build/*
	-git checkout -- dist

veryclean: clean
	-rm -rf node_modules

format:
	npx prettier --write .

format-check:
	npx prettier --check .

analyze:
	npm run lint

lint: analyze

fix:
	npx eslint --fix .
	npx prettier --write .

upgrade:
	npm update

check-upgrade:
	npm outdated || true

test: dist/sequence-diagram-min.js
	# Test the un-minified file (with underscore)
	$(NODE_MODULES)/qunit \
		--require ./test/underscore-shim.js \
		--require ./test/mocks.js \
		--require ./test/diagram-shim.js \
		test/grammar-tests.js

	# Test the un-minified file (with lodash)
	$(NODE_MODULES)/qunit \
		--require ./test/lodash-shim.js \
		--require ./test/mocks.js \
		--require ./test/diagram-shim.js \
		test/grammar-tests.js

test-ci: format-check analyze js css test

build/grammar.js: src/grammar.jison
	mkdir -p build
	$(NODE_MODULES)/jison $< -o $@.tmp

	# After building the grammar, run it through terser to fix some non-strict issues.
	$(NODE_MODULES)/terser \
		$@.tmp -o $@ \
		--comments all --compress --beautify

	rm $@.tmp

# Compile the grammar
build/diagram-grammar.js: src/diagram.js build/grammar.js
	$(NODE_MODULES)/preprocess $< . > $@

# Combine all javascript files together (Raphael and Snap.svg)
dist/sequence-diagram.js: src/main.js build/diagram-grammar.js src/jquery-plugin.js src/sequence-diagram.js src/theme.js src/theme-snap.js src/theme-raphael.js fonts/daniel/daniel_700.font.js
	mkdir -p dist
	$(NODE_MODULES)/preprocess $< . -SNAP=true -RAPHAEL=true  > $@

# Combine just Raphael theme
dist/sequence-diagram-raphael.js: src/main.js build/diagram-grammar.js src/jquery-plugin.js src/sequence-diagram.js src/theme.js src/theme-raphael.js fonts/daniel/daniel_700.font.js
	mkdir -p dist
	$(NODE_MODULES)/preprocess $< . -RAPHAEL=true > $@

# Combine just Snap.svg theme
dist/sequence-diagram-snap.js: src/main.js build/diagram-grammar.js src/jquery-plugin.js src/sequence-diagram.js src/theme.js src/theme-snap.js
	mkdir -p dist
	$(NODE_MODULES)/preprocess $< . -SNAP=true > $@

dist/sequence-diagram.css: src/sequence-diagram.css
	cp $< $@

# Minify the CSS
dist/sequence-diagram-min.css: dist/sequence-diagram.css
	$(NODE_MODULES)/minify $< > $@

# Move some fonts TODO optimize the fonts
dist/%.woff: fonts/daniel/%.woff
	cp $< $@

dist/%.woff2: fonts/daniel/%.woff2
	cp $< $@

# Minify the final javascript
dist/%-min.js dist/%-min.js.map: dist/%.js
	$(NODE_MODULES)/terser \
		$< -o $@ \
		--compress --comments \
		--source-map "url='$*-min.js.map'"

site: js css
	rm -rf build/site
	mkdir -p build/site/css build/site/js build/site/images
	cp site/index.html build/site/
	cp site/css/style.css build/site/css/
	cp site/images/* build/site/images/
	cp site/js/svginnerhtml.min.js build/site/js/
	cp dist/sequence-diagram-min.js dist/sequence-diagram-min.js.map \
		dist/sequence-diagram-snap-min.js dist/sequence-diagram-snap-min.js.map \
		build/site/js/
	cp dist/sequence-diagram-min.css dist/danielbd.woff dist/danielbd.woff2 build/site/css/
	cp node_modules/jquery/dist/jquery.min.js build/site/js/jquery.min.js
	cp node_modules/snapsvg/dist/snap.svg-min.js build/site/js/snap.svg-min.js
	cp node_modules/underscore/underscore-min.js build/site/js/underscore-min.js
	cp node_modules/webfontloader/webfontloader.js build/site/js/webfont.js
