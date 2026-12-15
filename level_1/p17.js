function productExceptSelf(arr) {
  let n = arr.length;
  let ans = new Array(n).fill(1);

  let prefix = 1;

  for (let i = 0; i < arr.length; i++) {
    ans[i] = prefix;
    prefix *= arr[i];
  }

  let suffix = 1;
  for (let j = n - 1; j >= 0; j--) {
    ans[j] *= suffix;
    suffix *= arr[j];
  }

  return ans;
}

console.log("The result : ", productExceptSelf([1, 2, 0, 4, 5]));
