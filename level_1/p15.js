// let's implement the maximum subarray sum problem using Kadane's algorithm

function maxSubarraySum(arr) {
  if (arr.length === 0) return 0;

  let currentSum = arr[0];
  let maxSum = arr[0];
  let subArray = [];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > currentSum + arr[i]) {
      subArray = [arr[i]];
    } else {
      subArray.push(arr[i]);
    }
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    maxSum = Math.max(maxSum, currentSum);
  }

  return { maxSum, subArray };
}

console.log(maxSubarraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));

// console.log(maxSubarraySum([3, -2, 5, -1, 6]));
// console.log(maxSubarraySum([-3, -2, -5, -1]));
