// function findUniqueElement(arr) {
//   const elementCount = {};
//   for (const num of arr) {
//     elementCount[num] = (elementCount[num] || 0) + 1;
//   }
//   for (const num in elementCount) {
//     if (elementCount[num] === 1) {
//       return parseInt(num);
//     }
//   }
//   return null;
// }

function findUniqueElement(arr) {
  let uniqueElement = 0;
  for (const num of arr) {
    uniqueElement ^= num;
  }
  return uniqueElement;
}

console.log(findUniqueElement([4, 1, 2, 1, 2]));
