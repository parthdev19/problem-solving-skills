/* let n = 56611156;

console.log(`Given number: ${n}`);

let n1 = n;

let numberLength = 0;

while (n1 > 0) {
    numberLength++;
    n1 = Math.floor(n1 / 10);
}

let sum=0;

for( i=0; i<numberLength; i++){
    sum = sum += n % 10
    n = Math.floor(n / 10);
}

console.log(`Sum of all numbers: ${sum}`);

*/

function sumOfDigits(num) {
    num = Math.abs(num);

    let sum = 0;

    while (num > 0) {
        let digit = num % 10;
        sum += digit;
        num = Math.floor(num / 10);
        console.log("num : ", num);
    }

    return sum;
}

console.log(sumOfDigits(12345));   // 15
//console.log(sumOfDigits(987));     // 24
//console.log(sumOfDigits(-123));    // 6
//console.log(sumOfDigits(0));       // 0
//console.log(sumOfDigits(19022003)); // 17
