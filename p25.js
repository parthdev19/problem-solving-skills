function findFirstDuplicate(arr) {
  let countObj = {};

  for (let i = 0; i < arr.length; i++) {
    if (Object.hasOwn(countObj, arr[i])) {
      return arr[i];
    } else {
      countObj[arr[i]] = 1;
    }
  }

  return -1;
}

console.log(findFirstDuplicate([1, 2, 3, 4, 5]));
