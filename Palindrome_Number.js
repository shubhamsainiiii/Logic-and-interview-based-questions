let num = 1231;
let temp = num;
let rev = 0;

while (temp > 0) {
    let digit = temp % 10;
    rev = rev * 10 + digit;
    temp = (temp - digit) / 10;
}
if (rev === num) {
    console.log(num, "is a palindrome number")
}
else {
    console.log(num, "is not a palindrome number")
}