import assert from "node:assert/strict";
import test from "node:test";
import { maskEmailAddress } from "../app/lib/verification-email.mjs";

test("masks a verification address without hiding its destination domain", () => {
  assert.equal(maskEmailAddress("torylinus1@gmail.com"), "to********@gmail.com");
  assert.equal(maskEmailAddress("a@example.com"), "a***@example.com");
});

test("returns an empty value for an invalid or missing address", () => {
  assert.equal(maskEmailAddress(""), "");
  assert.equal(maskEmailAddress("invalid"), "");
});
