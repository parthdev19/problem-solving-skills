function findEquilibriumIndex(arr) {
  const findSumArr = (arr) => {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
      sum += arr[i];
    }
    return sum;
  };

  let leftSum = 0;
  let rightSum = findSumArr(arr);

  for (let i = 0; i < arr.length; i++) {
    rightSum -= arr[i];
    if (leftSum === rightSum) {
      return i;
    }
    leftSum += arr[i];
  }
  return -1;
}

console.log("The result : ", findEquilibriumIndex([1, 7, 3, 6, 5, 6]));
