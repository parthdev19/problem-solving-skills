function longestConsecutive(arr) {
  const numSet = new Set(arr);
  console.log(numSet);

  let longestStreak = 0;
  for (const num of numSet) {
    if (!numSet.has(num - 1)) {
      let currentNum = num;
      let currentStreak = 1;
      while (numSet.has(currentNum + 1)) {
        currentNum++;
        currentStreak++;
      }
      longestStreak = Math.max(longestStreak, currentStreak);
    }
  }
  return longestStreak;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2]));
// Expected: 4
