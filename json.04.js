// 2631. Group By

/**
 * @param {Function} fn
 * @return {Object}
 */
Array.prototype.groupBy = function (fn) {
    let resultObject = {};

    this.forEach((val) => {
        let key = fn(val);

        if (!resultObject[key]) {
            resultObject[key] = [];
        }

        resultObject[key].push(val);
    })

    return resultObject;
};


console.log([1, 2, 3].groupBy(String)) // {"1":[1],"2":[2],"3":[3]}

