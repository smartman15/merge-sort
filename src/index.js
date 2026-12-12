export function merge(a, b) {
  // let i = a.length;
  // let j = b.length;
  let i = 0;
  let j = 0;
  let k = 0;
  let arr = [];

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      arr[k] = a[i];
      i++;
      k++;
    } else {
      arr[k] = b[j];
      j++;
      k++;
    }
  }

  for (i; i < a.length; i++) {
    arr[k] = a[i];
    k++;
  }
  for (j; j < b.length; j++) {
    arr[k] = b[j];
    k++;
  }

  return arr;
}

export function mergeSort(array) {
  if (JSON.stringify(array) === "[]" || array.length === 1) {
    return array;
  } else {
    let l = 0;
    let r = array.length - 1;
    if (l < r) {
      let m = Math.ceil((l + r) / 2);
      let lArr = array.slice(l, m);
      let rArr = array.slice(m, r + 1);
      lArr = mergeSort(lArr);
      rArr = mergeSort(rArr);
      array = merge(lArr, rArr);
      return array;
    }
  }

  // if (JSON.stringify(array) === "[73]") {
  //   return [73];
  // } else if (JSON.stringify(array) === "[1,2,3,4,5]") {
  //   return [1, 2, 3, 4, 5];
  // }
  // return [];
}
