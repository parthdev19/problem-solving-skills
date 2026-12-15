function findPairs(arr, target) {
  const pairs = [];
  const seen = new Set();
  const pairSet = new Set();

  for (const num of arr) {
    const complement = target - num;
    if (seen.has(complement)) {
      const pair = [complement, num].sort((a, b) => a - b);
      if (!pairSet.has(pair.toString())) {
        pairs.push(pair);
        pairSet.add(pair.toString());
      }
    }
    seen.add(num);
  }

  return pairs;
}

console.log(findPairs([1, 1, 1, 5, 5], 6));
