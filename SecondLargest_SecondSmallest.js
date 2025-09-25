let arr = [1, 2, 4, 3, 7, 5, 4, 8, 9, 0]
let max = -Infinity, secondMax = -Infinity;
let min = Infinity, secondMin = Infinity;

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
        secondMax = max;
        max = arr[i];
    }
    else if (arr[i] < max && arr[i] > secondMax) {
        secondMax = arr[i];
    }

    if (arr[i] < min) {
        secondMin = min;
        min = arr[i];
    }
    else if (arr[i] > min && arr[i] < secondMin) {
        secondMin = arr[i];
    }
}
console.log("second maximum is ", secondMax)
console.log("second minimum is ", secondMin)