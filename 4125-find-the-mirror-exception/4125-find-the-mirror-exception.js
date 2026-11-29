/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
    const set = new Set(nums)

    for (x of set) {
        const reversed = parseInt(x.toString().split("").reverse().join(""))
        if (!set.has(reversed)) {
            return x
        }
    }
    return -1
};