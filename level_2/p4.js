function majorityElement(nums) {
  let count = 0;
  let candidate = null;

  // Step 1: Find candidate
  for (let num of nums) {
    if (count === 0) {
      candidate = num;
    }

    count += num === candidate ? 1 : -1;
  }

  // Step 2: Verify candidate
  let frequency = 0;

  for (let num of nums) {
    if (num === candidate) {
      frequency++;
    }
  }

  return frequency > nums.length / 2 ? candidate : -1;
}

console.log(majorityElement([3, 3, 4, 2, 3, 3, 3]));
// Output: 3

console.log(majorityElement([1, 2, 3, 4]));
// Output: -1
