const test = require("node:test");
const assert = require("node:assert/strict");
const { lineToPolygon } = require("../index.js");
const { lineString } = require("@turf/helpers");

test("an open cable gains its first point again and keeps the name", () => {
  const cable = lineString([[0, 0], [3, 0], [3, 2]], { name: "cable" });
  const cloth = lineToPolygon(cable);
  const ring = cloth.geometry.coordinates[0];
  assert.equal(ring.length, 4);
  assert.deepEqual(ring[3], ring[0]);
  assert.equal(cloth.properties.name, "cable");
  assert.equal(cable.geometry.coordinates.length, 3);
});

test("rewriting the cable adds the first point on the original", () => {
  const cable = lineString([[0, 1], [2, 1], [2, 3]], { name: "cable" });
  const cloth = lineToPolygon(cable, { mutate: true });
  assert.notEqual(cloth, cable);
  assert.equal(cable.geometry.coordinates.length, 4);
  assert.deepEqual(cable.geometry.coordinates[3], [0, 1]);
  assert.equal(cable.properties.name, "cable");
});

test("an open cable that must stay open stops", () => {
  const cable = lineString([[0, 0], [2, 0], [2, 2]], { name: "cable" });
  assert.throws(() => lineToPolygon(cable, { autoComplete: false }));
  assert.equal(cable.geometry.coordinates.length, 3);
});
