const firstArray = [1, 2, 3];
const secondArray = [4, 5, 6, "too"];

const mergedArray = [...firstArray, ...secondArray];

console.log(mergedArray);