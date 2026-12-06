// 2626. Array Reduce Transformation

/**
 * @param {number[]} nums
 * @param {Function} fn
 * @param {number} init
 * @return {number}
 */

let nums = [1, 2, 3, 4];

let fn = function sum(accum, curr) { return accum + curr * curr; };

let init = 0;

var reduce = function(nums, fn, init) {
    if(nums.length === 0) return init;

    let number = init;

    nums.forEach((val) => {
        number = fn(number,val);
    });

    return number;
    
};

console.log(reduce(nums, fn, init));
