function assertSingleActor(assert, d, alias, name) {
  name = name || alias;

  assert.equal(d.actors.length, 1, "Correct actors count");

  var a = d.actors[0];
  assert.equal(a.name, name, "Actors A's name");
  assert.equal(a.alias, alias, "Actors A's alias");
  assert.equal(a.index, 0, "Actors A's index");
}

function assertSingleArrow(
  assert,
  d,
  arrowtype,
  linetype,
  actorA,
  actorB,
  message,
) {
  actorA = actorA || "A";
  actorB = actorB || "B";
  message = message || "Message";

  assert.equal(d.actors.length, 2, "Correct actors count");

  var a = d.actors[0];
  var b = d.actors[1];
  assert.equal(a.name, actorA, "Actors A name");
  assert.equal(b.name, actorB, "Actors B name");

  assert.equal(d.signals.length, 1, "Correct signals count");
  assert.equal(d.signals[0].type, "Signal", "Correct signal type");
  assert.equal(d.signals[0].actorA, a, "Actors A");
  assert.equal(d.signals[0].actorB, b, "Actors B");

  assert.equal(d.signals[0].message, message, "Signal message");

  assert.equal(d.signals[0].arrowtype, arrowtype, "Arrowhead type");
  assert.equal(d.signals[0].linetype, linetype, "Line type");
}

function assertSingleNote(assert, d, placement, actors, message) {
  message = message || "Message";

  assert.equal(d.signals.length, 1, "Correct notes count");

  var note = d.signals[0];
  assert.equal(note.type, "Note", "Correct signal type");
  assert.equal(note.placement, placement, "Correct signal placement");
  assert.equal(note.message, message, "Correct signal message");

  if (_.isArray(actors)) {
    assert.equal(_.isArray(d.actors), true, "Correct actors array");
    assert.equal(d.actors.length, actors.length, "Correct actors count");

    assert.equal(note.actor.length, actors.length, "Correct note actors");
    for (var i = 0; i < actors.length; i++) {
      assert.equal(d.actors[i].name, actors[i], "Correct actor");
      assert.equal(note.actor[i].name, actors[i], "Correct note actor");
    }
  } else {
    assert.equal(d.actors.length, 1, "Correct actors count");
    assert.equal(note.actor.name, actors, "Correct note actor");
  }
}

function assertEmptyDocument(assert, d) {
  assert.equal(d.title, undefined, "No title");
  assert.equal(d.actors.length, 0, "Zero actors");
  assert.equal(d.signals.length, 0, "Zero signals");
}

var LINETYPE = Diagram.LINETYPE;
var ARROWTYPE = Diagram.ARROWTYPE;
var PLACEMENT = Diagram.PLACEMENT;

/*
function regexQUnit.test(regex, string) {
	console.log(string, regex.exec(string));
}

QUnit.test("Regex Tests", function(assert) {
	// These are here to debug regex problems with unicode
	//var r = /[^\->:\n,]+\b/;
	var r = /[^\->:\n,]+/;
	regexQUnit.test(r, "blah");
	regexQUnit.test(r, "bl:ah");
	regexQUnit.test(r, "中国");
	regexQUnit.test(r, " 中国 ");

	regexQUnit.test(/^(.+) as (\S+)\s*$/i, "blah");
	regexQUnit.test(/^(.+) as (\S+)\s*$/i, " as as as b");
});
*/

QUnit.test("Solid Arrow", function (assert) {
  var d = Diagram.parse("A->B: Message");
  assertSingleArrow(assert, d, ARROWTYPE.FILLED, LINETYPE.SOLID);
});

QUnit.test("Dashed Arrow", function (assert) {
  var d = Diagram.parse("A-->B: Message");
  assertSingleArrow(assert, d, ARROWTYPE.FILLED, LINETYPE.DOTTED);
});

QUnit.test("Solid Open Arrow", function (assert) {
  var d = Diagram.parse("A->>B: Message");
  assertSingleArrow(assert, d, ARROWTYPE.OPEN, LINETYPE.SOLID);
});

QUnit.test("Dashed Open Arrow", function (assert) {
  var d = Diagram.parse("A-->>B: Message");
  assertSingleArrow(assert, d, ARROWTYPE.OPEN, LINETYPE.DOTTED);
});

QUnit.test("Titles", function (assert) {
  assert.equal(Diagram.parse("Title: title").title, "title", "Title");
  assert.equal(
    Diagram.parse("Title: line1\\nline2").title,
    "line1\nline2",
    "Multiline Title",
  );
  assert.equal(
    Diagram.parse("Title title").title,
    "title",
    "Title without colon",
  );
  assert.equal(
    Diagram.parse("Title:: title").title,
    ": title",
    "Title with multiple colons",
  );
});

QUnit.test("Unicode", function (assert) {
  assert.equal(Diagram.parse("Title: 中国").title, "中国", "Unicode Title");
  assertEmptyDocument(assert, Diagram.parse("# 中国"));
  assertSingleActor(assert, Diagram.parse("Participant 中国"), "中国");
  assertSingleActor(
    assert,
    Diagram.parse("Participant 中国 as alias"),
    "alias",
    "中国",
  );
  assertSingleActor(assert, Diagram.parse("中国->中国: Message"), "中国");
});

QUnit.test("Empty documents", function (assert) {
  assertEmptyDocument(assert, Diagram.parse(""));
  assertEmptyDocument(assert, Diagram.parse(" \t\n"));
  assertEmptyDocument(assert, Diagram.parse("\r\n\r\n"));
});

QUnit.test("Whitespace", function (assert) {
  assertSingleArrow(
    assert,
    Diagram.parse("  A  -  > B  : Message  "),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
  );
  assertSingleArrow(
    assert,
    Diagram.parse("\n\nA->B: Message\n\n"),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
  );

  assertSingleActor(assert, Diagram.parse("  A  -> A: blah"), "A");
});

QUnit.test("Comments", function (assert) {
  // Comments must be on lines on their own
  assertEmptyDocument(assert, Diagram.parse("#"));
  assertEmptyDocument(assert, Diagram.parse("# comment"));
  assertEmptyDocument(assert, Diagram.parse(" # comment"));
  assertEmptyDocument(assert, Diagram.parse("# A->B: Title"));

  // If # is encountered elsewhere, it is part of the names
  assertSingleArrow(
    assert,
    Diagram.parse("A#->B: Message"),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
    "A#",
    "B",
  );
  assertSingleArrow(
    assert,
    Diagram.parse("A->B#: Message"),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
    "A",
    "B#",
  );
  assertSingleArrow(
    assert,
    Diagram.parse("A->B: Message # not a comment"),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
    "A",
    "B",
    "Message # not a comment",
  );

  assert.equal(
    Diagram.parse("Title: title # not a comment").title,
    "title # not a comment",
  );
  assertSingleNote(
    assert,
    Diagram.parse("note left of A: Message # not a comment"),
    PLACEMENT.LEFTOF,
    "A",
    "Message # not a comment",
  );
});

QUnit.test("Notes", function (assert) {
  assertSingleNote(
    assert,
    Diagram.parse("Note left of A: Message"),
    PLACEMENT.LEFTOF,
    "A",
  );
  assertSingleNote(
    assert,
    Diagram.parse("Note right of A: Message"),
    PLACEMENT.RIGHTOF,
    "A",
  );
  assertSingleNote(
    assert,
    Diagram.parse("Note over A: Message"),
    PLACEMENT.OVER,
    "A",
  );
  assertSingleNote(
    assert,
    Diagram.parse("Note over A,B: Message"),
    PLACEMENT.OVER,
    ["A", "B"],
  );

  // We don't allow "as X" when referencing an actor
  assertSingleNote(
    assert,
    Diagram.parse("Note over C as A,B: Message"),
    PLACEMENT.OVER,
    ["C as A", "B"],
  );
});

QUnit.test("Participants", function (assert) {
  assertSingleActor(assert, Diagram.parse("Participant Bob"), "Bob");
  assertSingleActor(
    assert,
    Diagram.parse("Participant Name with spaces"),
    "Name with spaces",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant Name with spaces as alias"),
    "alias",
    "Name with spaces",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant Name with 'as' in it"),
    "Name with 'as' in it",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant Double as as alias"),
    "alias",
    "Double as",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant Bob \\n with newline"),
    "Bob \n with newline",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant Bob \\n with newline as alias"),
    "alias",
    "Bob \n with newline",
  );
  assertSingleActor(assert, Diagram.parse("Participant Object"), "Object");
});

QUnit.test("Newlines", function (assert) {
  assertSingleActor(
    assert,
    Diagram.parse("Participant A\nNote left of A: Hello"),
    "A",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant A\rNote left of A: Hello"),
    "A",
  );
  assertSingleActor(
    assert,
    Diagram.parse("Participant A\r\nNote left of A: Hello"),
    "A",
  );
});

QUnit.test("Quoted names", function (assert) {
  assertSingleArrow(
    assert,
    Diagram.parse('"->:"->B: M'),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
    "->:",
    "B",
    "M",
  );
  assertSingleArrow(
    assert,
    Diagram.parse('A->"->:": M'),
    ARROWTYPE.FILLED,
    LINETYPE.SOLID,
    "A",
    "->:",
    "M",
  );
  assertSingleActor(assert, Diagram.parse('Participant "->:"'), "->:");
});

QUnit.test("API", function (assert) {
  // Public API
  assert.ok(typeof Diagram.parse == "function");

  var d = Diagram.parse("Participant A");
  assert.ok(d instanceof Diagram);
  assert.ok(typeof d.drawSVG == "function");

  // Private API
  assert.ok(typeof d.getActor == "function");
  assert.ok(typeof d.getActorWithAlias == "function");
  assert.ok(typeof d.setTitle == "function");
  assert.ok(typeof d.addSignal == "function");
});
