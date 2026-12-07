// function longestUniqueSubstring(str) {
//   let subArr = [];
//   let longestSubstring = 0;

//   for (let i = 0; i < str.length; i++) {
//     if (subArr.includes(str[i])) {
//       // Remove characters until the duplicate is removed
//       while (subArr.includes(str[i])) {
//         subArr.shift();
//       }
//     }

//     // Add current character
//     subArr.push(str[i]);

//     // Update maximum length
//     if (subArr.length > longestSubstring) {
//       longestSubstring = subArr.length;
//     }
//   }

//   return longestSubstring;
// }

// Sliding Window method for better performance

function longestUniqueSubstring(str) {
  let charIndex = {};
  let left = 0;
  let longestSubstring = 0;

  for (let right = 0; right < str.length; right++) {
    let currentChar = str[right];

    if (
      charIndex[currentChar] !== undefined &&
      charIndex[currentChar] >= left
    ) {
      left = charIndex[currentChar] + 1;
    }

    charIndex[currentChar] = right;

    let currentLength = right - left + 1;

    longestSubstring = Math.max(longestSubstring, currentLength);
  }

  return longestSubstring;
}

console.log(longestUniqueSubstring("abcabcbb")); // 3

// console.log(longestUniqueSubstring("bbbbb")); // 1
// console.log(longestUniqueSubstring("pwwkew")); // 3
// console.log(longestUniqueSubstring("dvdf")); // 3
// console.log(longestUniqueSubstring("abcbde")); // 4
// console.log(longestUniqueSubstring("abcdefabc")); // 6
