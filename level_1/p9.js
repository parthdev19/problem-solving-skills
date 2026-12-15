function secondMostFrequent(arr) {
    const countObj = {};
    const firstSeen = [];

    // Step 1: Count frequencies and preserve original order
    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];

        if (!Object.hasOwn(countObj, item)) {
            countObj[item] = 0;
            firstSeen.push(item);
        }

        countObj[item]++;
    }

    // Step 2: Find two highest distinct frequencies
    let firstHighestFreq = -Infinity;
    let secondHighestFreq = -Infinity;

    let firstHighestElement = null;
    let secondHighestElement = null;

    for (let i = 0; i < firstSeen.length; i++) {
        const item = firstSeen[i];
        const frequency = countObj[item];

        if (frequency > firstHighestFreq) {
            secondHighestFreq = firstHighestFreq;
            secondHighestElement = firstHighestElement;

            firstHighestFreq = frequency;
            firstHighestElement = item;

        } else if (
            frequency < firstHighestFreq &&
            frequency > secondHighestFreq
        ) {
            secondHighestFreq = frequency;
            secondHighestElement = item;
        }
    }

    return secondHighestElement;
}

console.log("Result : ", secondMostFrequent([3, 3, 3, 4, 4, 2, 2, 2, 1]));