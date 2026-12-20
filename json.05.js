// 2722. Join Two Arrays by ID

/**
 * @param {Array} arr1
 * @param {Array} arr2
 * @return {Array}
 */

let arr1 = [{"id": 1,"x": 1},{"id": 2,"x": 9}];
let arr2 = [{"id": 3,"x": 5}];

var join = function(arr1, arr2) {
    let joinedArray = new Map();

    for(let obj of arr1){
        joinedArray.set(obj.id, obj);
    }

    for(let obj of arr2){
        if(joinedArray.has(obj.id)){
            joinedArray.set(obj.id, {...joinedArray.get(obj.id), ...obj})
        }
        else{
            joinedArray.set(obj.id, obj);
        }
    }

    return Array.from(joinedArray.values()).sort((a,b) => a.id - b.id);
};

console.log(join(arr1, arr2)); // [{"id":1,"x":1},{"id":2,"x":9},{"id":3,"x":5}]