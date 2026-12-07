function maxProductSubarray(arr) {
  if (arr.length === 0) return null;

  let currentMul = 1;
  let maxMul = 1;

  for (let i = 0; i < arr.length; i++) {
    currentMul = Math.max(arr[i], currentMul * arr[i]);
    maxMul = Math.max(maxMul, currentMul);
  }

  return maxMul;
}

console.log("The result : ", maxProductSubarray([-2, -3, -4]));
