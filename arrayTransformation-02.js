// 2634. Filter Elements from Array


/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
*/

let arr = [1, 2, 3, 4, 5];
let fn = (n) => {
    return n%2 === 0;
}
let fn2 = (n) => {
    return n>3;
}

var filter = function(arr, fn) {
    let filteredArr = [];

    for(let i=0; i<arr.length; i++){
        if(fn(arr[i], i)){
            filteredArr.push(arr[i]);
        }
    }
    
    return filteredArr
};


console.log(filter(arr, fn));
console.log(filter(arr, fn2));
