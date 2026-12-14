// 2622. Cache With Time Limit

var TimeLimitedCache = function () {
    this.cache = new Map();
};

TimeLimitedCache.prototype.set = function (key, value, duration) {
    const alreadyExist = this.cache.get(key);

    if (alreadyExist) {
        clearTimeout(alreadyExist.timeID);
    }

    const timeID = setTimeout(() => {
        this.cache.delete(key);
    }, duration);

    this.cache.set(key, { value, timeID });

    return Boolean(alreadyExist);
};


TimeLimitedCache.prototype.get = function (key) {
    if (this.cache.has(key)) {
        return this.cache.get(key).value;
    }
    return -1;
};


TimeLimitedCache.prototype.count = function () {
    return this.cache.size;
};


const timeLimitedCache = new TimeLimitedCache()

console.log(timeLimitedCache.set(1, 43, 1000)); // true
console.log(timeLimitedCache.get(1)); // 43
console.log(timeLimitedCache.count()); // 1
