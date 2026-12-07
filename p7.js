// function findMissingNumber(arr) {

//     const isExists = (num) => {
//         for (let i = 0; i < arr.length; i++) {
//             if (num == arr[i]) {
//                 return true;
//             }
//         }
//         return false;
//     };

//     for (let j = 0; j < arr.length + 1; j++) {
//         const isMissing = isExists(j);
//         if (!isMissing) {
//             return j;
//         }
//     }
// }

function findMissingNumber(arr) {
    let s = arr.length;

    let expectedSum = s * (s + 1) / 2;

    let sumNum = 0;

    for (let i = 0; i < s; i++) {
        sumNum += arr[i];
    }

    return expectedSum - sumNum;
}

console.log(findMissingNumber([3, 0, 1]));
// Output: 2

console.log(findMissingNumber([0, 1]));
// Output: 2

console.log(findMissingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]));
// Output: 8

console.log(findMissingNumber([0]));
// Output: 1

console.log(findMissingNumber([0, 5, 3, 1, 4, 2]));

