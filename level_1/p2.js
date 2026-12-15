/* function reverseNumber(num) {

	let sign = num < 0 ? true :  false;
    num = Math.abs(num);
	
	let revNum = 0;

    while (num > 0) {
		lastDigit = num % 10;
		revNum = ( revNum * 10 ) + lastDigit;
		num = Math.floor(num / 10);
	}
	
	return sign ? revNum * (-1) : revNum;
}

console.log(reverseNumber(-12345));

*/

function reverseNumber(num) {
    const sign = num < 0 ? -1 : 1;
    num = Math.abs(num);

    let revNum = 0;

    while (num > 0) {
        const lastDigit = num % 10;

        revNum = revNum * 10 + lastDigit;

        num = Math.floor(num / 10);
    }

    return revNum * sign;
}

console.log(reverseNumber(-12345)); // -54321
console.log(reverseNumber(9081));  // 1809
console.log(reverseNumber(1200));  // 21
console.log(reverseNumber(0));     // 0