# JS Sequence Diagrams

Generates UML sequence diagrams from simple text.

by Andrew Brampton ([bramp.net](https://bramp.net)) (c) 2012-2026

[!["Buy Me A Coffee"](https://www.buymeacoffee.com/assets/img/custom_images/orange_img.png)](https://www.buymeacoffee.com/bramp)

[![Test](https://github.com/bramp/js-sequence-diagrams/actions/workflows/test.yml/badge.svg)](https://github.com/bramp/js-sequence-diagrams/actions/workflows/test.yml) [![License](https://img.shields.io/npm/l/js-sequence-diagrams.svg)](LICENCE)

[Demo & Documentation](https://bramp.net/js-sequence-diagrams/)

---

## Example

We turn

```
Alice->Bob: Hello Bob, how are you?
Note right of Bob: Bob thinks
Bob-->Alice: I am good thanks!
```

into

![Sample generated UML diagram](https://bramp.net/js-sequence-diagrams/images/sample.svg)

## Requirements

You will need [Snap.svg](http://snapsvg.io/), [Web Font Loader](https://github.com/typekit/webfontloader) (if you wish to use custom fonts), [underscore.js](http://underscorejs.org/) (or [lodash](https://lodash.com/)), and optionally [jQuery](https://jquery.com/).

## Installation

### npm

```bash
npm install js-sequence-diagrams
```

### CDN

```html
<script src="https://cdn.jsdelivr.net/npm/js-sequence-diagrams/dist/sequence-diagram-min.js"></script>
```

Also import the CSS if you plan to use the hand drawn theme:

```html
<link
  href="https://cdn.jsdelivr.net/npm/js-sequence-diagrams/dist/sequence-diagram-min.css"
  rel="stylesheet"
/>
```

Not using a package manager? No problem. Just download the dependencies, and include them yourself.
If you plan to use the hand drawn theme, don't forget to put the two font files in your css folder:
`/fonts/daniel/danielbd.woff` and `/fonts/daniel/danielbd.woff2`.

## Usage

Use `Diagram.parse` when your diagram comes from JavaScript. Separate statements with a newline, then pass `drawSVG` a DOM element or its ID (without `#`):

```html
<div id="diagram"></div>
<script>
  var source = ["Client->Server: Request", "Server-->Client: Response"].join("\n");
  var d = Diagram.parse(source);
  var options = { theme: "simple" };
  d.drawSVG("diagram", options);
</script>
```

To target a class, pass an element such as `document.querySelector(".diagram")` instead of an ID. See [Options](#options) for the available themes and styling.

### Using jQuery

The jQuery plugin reads the text of each matching element and replaces it with a diagram. Put each statement on its own line. Use separate elements for independent diagrams:

```html
<div class="diagram">
Client->Server: Sign in
Server-->Client: Welcome
</div>
<div class="diagram">
Client->Server: Sign out
Server-->Client: Goodbye
</div>
<script>
  var options = { theme: "hand" };
  $(".diagram").sequenceDiagram(options);
</script>
```

If you already have the source in a variable, pass it directly to `Diagram.parse` as shown above. You don't need to put it in the page first.

For full examples check out [the demo site](https://bramp.net/js-sequence-diagrams/).

## Options

```javascript
var options = {
  // Change the styling of the diagram, typically one of 'simple', 'hand'. New themes can be registered with registerTheme(...).
  theme: string,

  // CSS style to apply to the diagram's svg tag. (Only supported if using snap.svg)
  css_class: string,
};
```

## Styling

The following CSS classes are applied to the SVG diagram when using snap.svg:

- `sequence`: Applies to main SVG tag.
- `title`: Applied to the title of the diagram.
- `actor`: Applied to the actors.
- `signal`: Applied to the signals.
- `note`: Applied to all notes.

The diagram can then be customised, for example:

```css
.signal text {
  fill: #000000;
}
.signal text:hover {
  fill: #aaaaaa;
}
.note rect,
.note path {
  fill: #ffff00;
}
.title rect,
.title path,
.actor rect,
.actor path {
  fill: #ffffff;
}
```

## Raphaël Deprecation

Version 1.x of this library used [Raphaël](http://raphaeljs.com/) for drawing the diagrams, however, Raphaël had some limitations, and since disappeared from the Internet. We've decided to move to [Snap.svg](http://snapsvg.io/), which is a pure SVG implementation, instead of Raphaël which in addition to SVG, also supported VML (on Internet Explorer). This support of VML made it impossible to use some newer SVG capabilities. Native SVG allows us to use CSS styling, better font support, animations and more.

To aid in the transition Version 2.x will support both Raphaël and Snap.svg (preferring Snap.svg). If you include Raphaël instead of snap.svg, it will default to using Raphaël as the rendering library.

There are also four transitional themes, `'snapSimple'`, `'snapHand'`, `'raphaelSimple'`, `'raphaelHand'`, which force the use of either Snap.svg, or Raphaël.

The plan is to drop support for Raphaël in a future release, simplifying the library, and reducing the file size.

### Adding a Font

Raphael requires Cufon style fonts. Find the font you want in ttf or otf format, visit [Cufon's site](http://cufon.shoqolate.com/generate/) and process it into a javascript file. Then ensure the font is included via the HTML, or recompile after altering `main.js`. So far only the hand drawn font, Daniel Bold, has been included.

## Build & Testing

The build is managed by a `Makefile` and uses tools from npm. Both `make` and [npm](https://github.com/npm/npm) (Node.js 20+) are required:

```bash
make install
make all
```

We use [QUnit](https://qunitjs.com/) for testing across both [lodash](https://lodash.com/) and [Underscore](http://underscorejs.org/):

```bash
make test
```

## Contributors

via [GitHub](https://github.com/bramp/js-sequence-diagrams/graphs/contributors)

## Thanks

This project makes use of [Jison](https://zaach.github.io/jison/), snap.svg, underscore.js, and the awesome [Daniel font](http://www.dafont.com/daniel.font) (which is free to use for any purpose).

Many thanks to [Web Sequence Diagrams](http://www.websequencediagrams.com/) which greatly inspired this project, and forms the basis for the syntax.

## Related

- [Web Sequence Diagrams](http://www.websequencediagrams.com/) Server side version with a commercial offering
- [flowchart.js](https://adrai.github.io/flowchart.js/) A similar project that draws flow charts in the browser

## Licence (Simplified BSD License)

Copyright (c) 2012-2026, Andrew Brampton
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

- Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
- Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
