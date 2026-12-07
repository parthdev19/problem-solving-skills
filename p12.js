function groupAnagrams(arr) {
    let pattArr = {};

    const sortCharacter = (str) => {
        let sortStr = str.split("");

        for (let i = 0; i < sortStr.length; i++) {

            for (let j = i + 1; j < sortStr.length; j++) {

                if (sortStr[i] > sortStr[j]) {
                    [sortStr[i], sortStr[j]] = [sortStr[j], sortStr[i]];
                }
            }

        }

        return sortStr.join("");
    };

    for (let i = 0; i < arr.length; i++) {
        const strsort = sortCharacter(arr[i]);

        if (pattArr[strsort]) {
            pattArr[strsort].push(arr[i]);
        } else {
            pattArr[strsort] = [arr[i]];
        }
    }

    return pattArr;
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
