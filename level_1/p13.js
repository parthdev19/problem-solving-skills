function rotateArray(arr, k) {
    const arrLen = arr.length;


    if (arrLen === 0) return arr;

    const rotation = k % arrLen;

    for (let i = 0; i < rotation; i++) {
        const temp = arr[arrLen - 1];

        for (let j = arrLen - 1; j > 0; j--) {
            arr[j] = arr[j - 1];
        }

        arr[0] = temp;
    }

    return arr;
}

console.log(rotateArray([1, 2, 3, 4, 5, 6, 7], 3));

console.log(rotateArray([-1, -100, 3, 99], 2)); // Output: [3, 99, -1, -100]

console.log(rotateArray([1, 2, 3], 1)); // Output: [3, 1, 2]

console.log(rotateArray([1, 2, 3], 5)); // Output: [2, 3, 1]

console.log(rotateArray([], 3));


function rotateArray1(arr, k) {
    const n = arr.length;

    if (n === 0) return arr;

    k = k % n;

    function reverseArray(arr, start, end) {
        while (start < end) {
            const temp = arr[start];
            arr[start] = arr[end];
            arr[end] = temp;

            start++;
            end--;
        }
    }

    // Step 1: Reverse the entire array
    reverseArray(arr, 0, n - 1);

    // Step 2: Reverse the first k elements
    reverseArray(arr, 0, k - 1);

    // Step 3: Reverse the remaining elements
    reverseArray(arr, k, n - 1);

    return arr;
}

// [1, 2, 3]