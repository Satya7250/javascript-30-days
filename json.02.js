// 2677. Chunk Array

/**
 * @param {Array} arr
 * @param {number} size
 * @return {Array}
 */

const arr = [1, 2, 3, 4, 5];
const size = 2;

var chunk = function(arr, size) {

    let newArray = [];
    
    // for(let i=0; i<arr.length; i+=size){
    //     newArray.push(arr.slice(i,i+size));
    // }

    while(arr.length > 0){
        newArray.push(arr.splice(0,size));
    }

    return newArray;

};

console.log(chunk(arr, size));
