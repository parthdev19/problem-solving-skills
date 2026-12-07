function countFrequency(arr) {
    const countFreObj = {};

    for (let i = 0; i < arr.length; i++) {
        const item = arr[i];

        if (Object.hasOwn(countFreObj, item)) {
            countFreObj[item] += 1;
        } else {
            countFreObj[item] = 1;
        }
    }

    return countFreObj;
}

console.log(countFrequency(['a', 'b', 'b', 'a', 'c']));