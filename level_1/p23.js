function maxAdjacentProduct(arr) {
  if (arr.length < 2) return null;
  let maxProduct = arr[0] * arr[1];
  for (let i = 1; i < arr.length - 1; i++) {
    const product = arr[i] * arr[i + 1];
    if (product > maxProduct) {
      maxProduct = product;
    }
  }
  return maxProduct;
}

console.log(maxAdjacentProduct([5, 2, 8, 1]));
