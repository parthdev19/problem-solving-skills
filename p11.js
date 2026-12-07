// function moveZeros(arr) {
//     let arr1 = [];
//     let arr2 = [];

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === 0) {
//             arr2.push(arr[i]);
//         } else {
//             arr1.push(arr[i]);
//         }
//     }

//     return arr1.concat(arr2);
// }

function moveZeros(arr) {
    let insertPosition = 0;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] !== 0) {
            arr[insertPosition] = arr[i];
            insertPosition++;
        }
    }

    for (let j = insertPosition; j < arr.length; j++) {
        arr[j] = 0;
    }
    return arr;
}

console.log(moveZeros([0, 1, 0, 3, 12]));
console.log(moveZeros([0, 0, 0]));
console.log(moveZeros([]));