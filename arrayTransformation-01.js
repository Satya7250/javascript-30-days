// 2635. Apply Transform Over Each Element in Array

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */


let arr = [1, 2, 3];
let fn = function plusone(n) { return n + 1; }
let fn2 = function plusindex(n, i) { return n + i; }

var map = function(arr, fn) {
    let number = [];
    arr.forEach((val,i) => {
        number.push(fn(val,i));
    });
    return number;
};


console.log(map(arr, fn)); // Output: [2, 3, 4]
console.log(map(arr, fn2)); // Output: [1, 3, 5]