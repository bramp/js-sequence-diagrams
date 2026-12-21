const js = require("@eslint/js");
const globals = require("globals");

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2018,
      sourceType: "script",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.qunit,
        Diagram: "writable",
        Snap: "writable",
        Raphael: "writable",
        _: "writable",
        $: "writable",
        jQuery: "writable",
        BaseTheme: "writable",
        ARROWTYPE: "writable",
        LINETYPE: "writable",
        ALIGN_LEFT: "writable",
        ALIGN_CENTER: "writable",
        ALIGN_HORIZONTAL_CENTER: "writable",
        ALIGN_VERTICAL_CENTER: "writable",
        handLine: "writable",
        handRect: "writable",
        registerTheme: "writable",
        parser: "writable",
        grammar: "writable",
        assert: "writable",
      },
    },
    rules: {
      "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
      "no-undef": "warn",
      "no-redeclare": "off",
      "no-useless-escape": "off",
    },
  },
  {
    ignores: [
      "dist/*",
      "build/*",
      "bower_components/*",
      "node_modules/*",
      "_site/*",
      "fonts/*",
      "site/js/svginnerhtml.min.js",
    ],
  },
];
