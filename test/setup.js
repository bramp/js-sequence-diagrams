const underscore = require("underscore");
global._ = underscore;

global.Snap = {
  plugin: function () {},
};

global.Raphael = {
  st: {},
};

global.WebFont = {
  load: function () {},
};

global.Diagram = {
  themes: {},
};

// Also mock jQuery if needed
global.jQuery = undefined;
