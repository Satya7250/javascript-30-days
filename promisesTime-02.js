// 2621. Sleep

/**
 * @param {number} millis
 * @return {Promise}
 */

const millis = 3000;

async function sleep(millis) {
    await new Promise(resolve => setTimeout(() => {
        resolve(console.log(`Slept for ${millis/1000} seconds`));
    }, millis));
}

sleep(millis)
/** 
 * let t = Date.now()
 * sleep(100).then(() => console.log(Date.now() - t)) // 100
 */

