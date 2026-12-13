// 2637. Promise Time Limit

/**
 * @param {Function} fn
 * @param {number} t
 * @return {Function}
 */
var timeLimit = function (fn, t) {

    return async function (...args) {

        return new Promise((resolve, reject) => {
            const timerID = setTimeout(() => {
                reject("Time Limit Exceeded");
            }, t);

            fn(...args)
                .then((result) => {
                    clearTimeout(timerID);
                    resolve(result);
                })
                .catch((err) => {
                    clearTimeout(timerID);
                    reject(err);
                });
        });

    }
};



const limited = timeLimit((t) => new Promise(res => setTimeout(res, t)), 100);
limited(50).then(() => console.log("Success!")).catch(console.log)

