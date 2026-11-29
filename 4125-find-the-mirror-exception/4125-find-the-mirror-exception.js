/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
    const set = new Set(nums)

    for (num of nums) {
        const reversed = Number(num.toString().split("").reverse().join(""))
        if (!set.has(reversed)) {
            return num
        }
    }
    return -1
};