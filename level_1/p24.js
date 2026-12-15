function countNumbers(arr) {
  let count = {
    positive: 0,
    negative: 0,
    zero: 0,
  };

  for (let num of arr) {
    if (num > 0) {
      count.positive++;
    } else if (num < 0) {
      count.negative++;
    } else {
      count.zero++;
    }
  }
  return count;
}

console.log(countNumbers([1, -2, 0, 5, -7, 0, 3]));
