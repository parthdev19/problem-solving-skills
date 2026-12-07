function maxProductSubarray(arr) {
  if (arr.length === 0) return null;

  let maxProduct = arr[0];
  let minProduct = arr[0];
  let result = arr[0];

  for (let i = 1; i < arr.length; i++) {
    let current = arr[i];

    // Swap max and min when current number is negative
    if (current < 0) {
      [maxProduct, minProduct] = [minProduct, maxProduct];
    }

    maxProduct = Math.max(current, maxProduct * current);
    minProduct = Math.min(current, minProduct * current);

    result = Math.max(result, maxProduct);
  }

  return result;
}

console.log(maxProductSubarray([2, 3, -2, 4, 2]));
