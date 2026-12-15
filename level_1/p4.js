function findSecondLargest(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i];
        if (num > largest) {
            secondLargest = largest;
            largest = num;
        } else if (num > secondLargest && num < largest) {
            secondLargest = num;
        }
    }

    return {
        largest: largest == -Infinity ? null : largest,
        secondLargest: secondLargest == -Infinity ? null : secondLargest
    };
}

console.log("Result : ", findSecondLargest([5, 4, 8, 4, 3]));