/* 
Run: node assessment5.js
*/
const mergeUniqueSortedArrays = (arr1, arr2) => {
  const result = [];
  let i = 0,
    j = 0;
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] === arr2[j]) {
      if (result[result.length - 1] !== arr1[i]) result.push(arr1[i]);
      i++;
      j++;
    } else if (arr1[i] < arr2[j]) {
      if (result[result.length - 1] !== arr1[i]) result.push(arr1[i]);
      i++;
    } else {
      if (result[result.length - 1] !== arr2[j]) result.push(arr2[j]);
      j++;
    }
  }

  while (i < arr1.length) {
    if (result[result.length - 1] !== arr1[i]) result.push(arr1[i]);
    i++;
  }
  while (j < arr2.length) {
    if (result[result.length - 1] !== arr2[j]) result.push(arr2[j]);
    j++;
  }
  return result;
};

console.log(mergeUniqueSortedArrays([1, 2, 3, 4, 5], [2, 4, 6, 8]));