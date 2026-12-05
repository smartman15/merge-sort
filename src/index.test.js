import { merge, mergeSort } from ".";

test("Merge sort on empty array returns empty array", () => {
  expect(mergeSort([])).toEqual([]);
});
