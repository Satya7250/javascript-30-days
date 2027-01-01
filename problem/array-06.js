// 242. Valid Anagram

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */

let s = "anagram", t = "nagaram";

var isAnagram = function(s, t) {

    if(s.length !== t.length) return false;

    let freq = new Map();

    for (const ch of s) {
        freq.set(ch, (freq.get(ch) ?? 0) + 1);
    }

    for(let ch of t){
        
        const count = freq.get(ch);
        if(!count) return false;

        if(count === 1) {
            freq.delete(ch);
        } else {
            freq.set(ch, count-1);
        }
    }

    return freq.size === 0;
};

console.log(isAnagram(s, t));