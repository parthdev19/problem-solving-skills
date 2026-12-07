function findSecondLargest(arr) {
	if (arr.length <= 1) {
		return null;
	}

	const sortedArr = [...arr];

	// Sort in descending order manually
	for (let i = 0; i < sortedArr.length; i++) {
		for (let j = i + 1; j < sortedArr.length; j++) {
			if (sortedArr[i] < sortedArr[j]) {
				[sortedArr[i], sortedArr[j]] =
					[sortedArr[j], sortedArr[i]];
			}
		}
	}

	// Find second largest unique value
	for (let k = 0; k < sortedArr.length - 1; k++) {
		if (sortedArr[k] !== sortedArr[k + 1]) {
			return sortedArr[k + 1];
		}
	}

	return null;
}




console.log(findSecondLargest([7, 7, 7]));






// function findSecondLargest(arr) {

// 	let secLarNum = null;

// 	if (arr.length <= 1) {
// 		return secLarNum;
// 	}

// 	for (let i = 0; i < arr.length; i++) {
// 		for (let j = i + 1; j < arr.length; j++) {
// 			if (arr[i] < arr[j]) {
// 				[arr[i], arr[j]] = [arr[j], arr[i]];
// 			}
// 		}
// 	}

// 	console.log("Sort array : ", arr);

// 	for (let k = 0; k < arr.length; k++) {
// 		if (arr[k] != arr[k + 1]) {
// 			console.log("sdfsdf", k);
// 			secLarNum = arr[k + 1];
// 			break;
// 		}
// 	}

// 	return secLarNum;
// }

// console.log(findSecondLargest([10, 5, 8, 20, 15])); // 15
// console.log(findSecondLargest([4, 4, 3, 2]));         // 3
// console.log(findSecondLargest([1, 9]));                 // 1
// console.log(findSecondLargest([7, 7, 7]));              // null
// console.log(findSecondLargest([-10, -5, -20, -2]));    // -5
// console.log(findSecondLargest([5, 1, 5, 3]));          // 3


