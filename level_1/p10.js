// function longestConsecutive(arr) {
//     let longestSeries = 0;

//     for (let i = 0; i < arr.length; i++) {
//         let seriesLen = 0;

//         for (let j = arr[i]; j < arr.length; j++) {
//             if (arr.includes(j)) {
//                 seriesLen++;
//                 continue;
//             } else {
//                 if (seriesLen > longestSeries) {
//                     longestSeries = seriesLen;
//                 }
//                 break;
//             }
//         }
//     }

//     return longestSeries;
// }

// console.log(longestConsecutive([5, 5, 5, 5]));
// // Output: 1


// function longestConsecutive(arr) {
//     let longestSeries = 0;

//     for (let i = 0; i < arr.length; i++) {
//         let currentNum = arr[i];
//         let seriesLen = 1;

//         while (arr.includes(currentNum + 1)) {
//             currentNum++;
//             seriesLen++;
//         }

//         if (seriesLen > longestSeries) {
//             longestSeries = seriesLen;
//         }
//     }

//     return longestSeries;
// }

// console.log(longestConsecutive([5, 5, 5, 5]));


function longestConsecutive(arr) {
    const numObj = {};

    // Step 1: Store all numbers in an object
    for (let i = 0; i < arr.length; i++) {
        numObj[arr[i]] = true;
    }

    console.log(numObj);

    let longestSeries = 0;

    // Step 2: Find the starting point of each sequence
    for (let i = 0; i < arr.length; i++) {
        const num = arr[i];

        // Skip if the previous number exists
        if (!Object.hasOwn(numObj, num - 1)) {
            let currentNum = num;
            let seriesLen = 1;

            // Count consecutive numbers
            while (Object.hasOwn(numObj, currentNum + 1)) {
                currentNum++;
                seriesLen++;
            }

            if (seriesLen > longestSeries) {
                longestSeries = seriesLen;
            }
        }
    }

    return longestSeries;
}

console.log(longestConsecutive([100, 4, 200, 1, 3, 2, 4]));
// 4

// console.log(longestConsecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]));
// // 9

// console.log(longestConsecutive([5, 5, 5, 5]));
// 1