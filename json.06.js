// 2625. Flatten Deeply Nested Array

/**
 * @param {Array} arr
 * @param {number} depth
 * @return {Array}
 */


let arr = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]];
let depth = 1;

var flat = function (arr, n) {
    if(n === 0) return arr.slice();

    let flattend = [];

    for(let i=0; i<arr.length; i++){
        if(Array.isArray(arr[i])){
            let newArr = flat(arr[i], n-1);
            flattend.push(...newArr);
        }
        else{
            flattend.push(arr[i]);
        }
    }

    return flattend;
};

console.log(flat("flattend: ",arr, depth));