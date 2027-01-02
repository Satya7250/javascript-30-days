// 49. Group Anagrams

/**
 * @param {string[]} strs
 * @return {string[][]}
 */

const str = ["eat","tea","tan","ate","nat","bat"];

var groupAnagrams = function(strs) {

    let map = new Map();

    for(let val of strs){
        let key = val.split("").sort().join("");

        if(!map.has(key)){
            map.set(key,[]);
        }
        map.get(key).push(val);
    }

    return Array.from(map.values());
};

console.log(groupAnagrams(str));