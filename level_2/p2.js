function maxSubarraySum(arr, k) {
  let maxSum = 0;
  let currentSum = 0;

  for (let i = 0; i < k; i++) {
    currentSum += arr[i];
  }
  maxSum = currentSum;

  for (let i = k; i < arr.length; i++) {
    currentSum = currentSum - arr[i - k] + arr[i];
    maxSum = Math.max(maxSum, currentSum);
  }

  return maxSum;
}

console.log(maxSubarraySum([-5, -2, -8, -1], 2));

// console.log(maxSubarraySum([1, 2, 3, 4, 5], 2));
// console.log(maxSubarraySum([5, 5, 5, 5], 2));
// console.log(maxSubarraySum([-1, -2, -3], 2));
// console.log(maxSubarraySum([10], 1));
