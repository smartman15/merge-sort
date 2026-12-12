import { merge, mergeSort } from ".";

test.skip("Merge sort on empty array returns empty array", () => {
  expect(mergeSort([])).toEqual([]);
});

test.skip("Merge sort on [73] returns [73]", () => {
  expect(mergeSort([73])).toEqual([73]);
});

test.skip("Merge sort on [1, 2, 3, 4, 5] returns [1, 2, 3, 4, 5]", () => {
  expect(mergeSort([1, 2, 3, 4, 5])).toEqual([1, 2, 3, 4, 5]);
});

test("Merge sort on [3, 2, 1, 13, 8, 5, 0, 1] returns [0, 1, 1, 2, 3, 5, 8, 13]", () => {
  expect(mergeSort([3, 2, 1, 13, 8, 5, 0, 1])).toEqual([
    0, 1, 1, 2, 3, 5, 8, 13,
  ]);
});

test("Merge sort on [105, 79, 100, 110] returns [79, 100, 105, 110]", () => {
  expect(mergeSort([105, 79, 100, 110])).toEqual([79, 100, 105, 110]);
});
