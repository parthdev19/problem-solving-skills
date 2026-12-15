function findLeaders(arr) {
  let leaders = [];
  let maxFromRight = -Infinity;

  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] > maxFromRight) {
      maxFromRight = arr[i];
      leaders.unshift(arr[i]);
    }
  }

  return leaders;
}

// function findLeaders(arr) {
//   let leaders = [];
//   let maxFromRight = -Infinity;

//   for (let i = arr.length - 1; i >= 0; i--) {
//     if (arr[i] > maxFromRight) {
//       maxFromRight = arr[i];
//       leaders.push(arr[i]);
//     }
//   }

//   return leaders.reverse();
// }

console.log(findLeaders([16, 17, 4, 3, 5, 2]));
// [17, 5, 2]

console.log(findLeaders([5, 5, 5, 5]));
