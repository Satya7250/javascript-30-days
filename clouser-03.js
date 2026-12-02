// 2704. To Be Or Not To Be

/**
 * @param {string} val
 * @return {Object}
 */
var expect = function (val) {
    return {
        toBe: function (value) {
            if (val === value) {
                return true;
            }
            throw new Error("Not Equal");
        },
        notToBe: function (value) {
            if (val !== value) {
                return true;
            }
            throw new Error("Equal");
        }

    }
};

try {
    console.log(expect(5).toBe(5)); // true
    console.log(expect(5).notToBe(5)); // throws "Equal"
} catch (e) {
    console.log(e.message);
}