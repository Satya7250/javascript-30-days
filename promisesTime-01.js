// 2723. Add Two Promises

/**
 * @param {Promise} promise1
 * @param {Promise} promise2
 * @return {Promise}
 */

let promise1 = new Promise((resolve) => {
    setTimeout(() => {
        resolve(2);
    }, 1000);
});

let promise2 = new Promise((resolve) => {
    setTimeout(() => {
        resolve(3);
    }, 1000);
});

var addTwoPromises = async function(promise1, promise2) {
    const [num1, num2] = await Promise.all([promise1, promise2]);

    return new Promise(resolve => setTimeout(() => {
        resolve(num1+num2);
    }, 3000));
    
};

addTwoPromises(promise1, promise2)
.then(console.log)
.catch(console.error);

/**
 * addTwoPromises(Promise.resolve(2), Promise.resolve(2))
 *   .then(console.log); // 4
 */

