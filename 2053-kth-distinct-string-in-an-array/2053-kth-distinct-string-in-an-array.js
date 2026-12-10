/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
    const onlyOnce = arr.filter(item => arr.indexOf(item) === arr.lastIndexOf(item));
    return onlyOnce[k - 1] ? onlyOnce[k - 1] : ""
};