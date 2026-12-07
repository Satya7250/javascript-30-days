// 2629. Function Composition

/**
 * @param {Function[]} functions
 * @return {Function}
 */

let functions = [x => x+1, x => 2*x];
let x = 4;

var compose = function(functions) {
    
    return function(x) {

        for(let i=functions.length-1; i>=0; i--){
            x = functions[i](x);
        }
        return x;
    }
};

console.log("result: ", compose(functions)(x)); // 9

/**
 * const fn = compose([x => x + 1, x => 2 * x])
 * fn(4) // 9
 */
