import { merge, mergeSort } from ".";

test.skip("Merge sort on empty array returns empty array", () => {
  expect(mergeSort([])).toEqual([]);
});

test.skip("Merge sort on [73] returns [73]", () => {
  expect(mergeSort([73])).toEqual([73]);
});

test("Merge sort on [1, 2, 3, 4, 5] returns [1, 2, 3, 4, 5]", () => {
  expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});
