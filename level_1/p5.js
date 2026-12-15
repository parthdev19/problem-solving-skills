function removeDuplicates(arr) {
    let uniqueArr = [];

    const isUnique = (num) => {
        for (let j = 0; j < uniqueArr.length; j++) {
            if (num === uniqueArr[j]) {
                return false;
            }
        }
        return true;
    };

    for (let i = 0; i < arr.length; i++) {
        if (isUnique(arr[i])) {
            uniqueArr.push(arr[i]);
        }
    }

    return uniqueArr;
}


console.log("Result : ", removeDuplicates([-1, -1, 0, 1, 0]));


// function removeDuplicates(arr) {
//     return [...new Set(arr)];
// }

// console.log(removeDuplicates([-1, -1, 0, 1, 0]));
// // [-1, 0, 1]

