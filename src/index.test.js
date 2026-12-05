import { merge, mergeSort } from ".";

test("Merge sort on empty array returns empty array", () => {
  expect(mergeSort([])).toEqual([]);
});

test("Merge sort on [73] returns [73]", () => {
  expect(mergeSort([73])).toEqual([73]);
});
