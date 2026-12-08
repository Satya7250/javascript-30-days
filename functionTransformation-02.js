// 2703. Return Length of Arguments Passed

/**
 * @param {...(null|boolean|number|string|Array|Object)} args
 * @return {number}
 */

let args =[{},null,"3"]

var argumentsLength = function(...args) {
    let count = 0;
    for(let i=0; i<args.length; i++){
        count++;
    }
    return count;
};


console.log("result: ", argumentsLength(...args)); //3
/**
 * argumentsLength(1, 2, 3); // 3
 */
