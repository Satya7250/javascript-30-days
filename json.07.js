// 2705. Compact Object


/**
 * @param {Object|Array} obj
 * @return {Object|Array}
 */

let obj  = {"a": null, "b": [false, 1]};
var compactObject = function(obj) {
    if(obj === null) return obj;
    if(typeof obj !== "object") return obj;

    if(Array.isArray(obj)) {
        return obj.filter(Boolean).map(compactObject);
    }

    let compactObj = {};

    for(const key in obj){
        let value = compactObject(obj[key]);
        if(value){
            compactObj[key] = value;
        }
    }

    return compactObj;
};

console.log(compactObject(obj));
