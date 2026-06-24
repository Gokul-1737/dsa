let arr = [1, 2, 3, 4, 5, 1, 2, 3];
let duplicate = [];
for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] === arr[j] && !duplicate.includes(arr[i])) {
            duplicate.push(arr[i]);
        }
    }
}
console.log(duplicate); 