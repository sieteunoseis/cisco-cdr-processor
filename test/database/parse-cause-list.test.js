const { describe, it } = require("node:test");
const assert = require("node:assert");
const { parseCauseList } = require("../../src/database/queries");

describe("parseCauseList", () => {
  it("returns [] for empty input", () => {
    assert.deepStrictEqual(parseCauseList(undefined), []);
    assert.deepStrictEqual(parseCauseList(""), []);
  });
  it("parses a single code", () => {
    assert.deepStrictEqual(parseCauseList("41"), [41]);
  });
  it("parses comma-separated codes with spaces", () => {
    assert.deepStrictEqual(parseCauseList("41, 21,16"), [41, 21, 16]);
  });
  it("drops non-numeric entries and duplicates", () => {
    assert.deepStrictEqual(parseCauseList("41,abc,,41,21x,393216"), [
      41, 393216,
    ]);
  });
});
