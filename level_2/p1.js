function productExceptSelf(nums) {
  let result = new Array(nums.length).fill(1);

  let prefix = 1;

  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }

  let sufix = 1;

  for (let j = nums.length - 1; j >= 0; j--) {
    result[j] *= sufix;
    sufix *= nums[j];
  }

  return result;
}

console.log(productExceptSelf([1, 2, 3, 4]));
// Expected: [24, 12, 8, 6]
