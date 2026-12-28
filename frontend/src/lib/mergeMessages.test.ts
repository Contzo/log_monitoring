import { expect, test } from "vitest";
import { mergeMessages } from "./mergeMessages";

const message = (id: number) => ({ id, text: `message ${id}` });
const ids = (messages: { id: number }[]) => messages.map((m) => m.id);

test("adds only new messages, newest first", () => {
  const current = [message(103), message(102), message(101)];

  const result = mergeMessages(current, [message(104), message(103)], 10);

  expect(ids(result)).toEqual([104, 103, 102, 101]);
  expect(result[1]).toBe(current[0]); // the same object, not a copy
});

test("returns the same array when there is nothing new", () => {
  const current = [message(102), message(101)];

  expect(mergeMessages(current, [message(102)], 10)).toBe(current);
});

test("drops the oldest messages above the maximum", () => {
  const current = [message(102), message(101)];

  expect(ids(mergeMessages(current, [message(103)], 2))).toEqual([103, 102]);
});
