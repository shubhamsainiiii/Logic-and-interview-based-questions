let arr = [1, 2, 3, 6, 4, -8, 5, 0, 7];
let largest = arr[0]
let smallest = arr[0]

for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
        largest = arr[i]
    }

    if (arr[i] < smallest) {
        smallest = arr[i]
    }
}
console.log("largest element is : ", largest)
console.log("smallest element is : ", smallest)