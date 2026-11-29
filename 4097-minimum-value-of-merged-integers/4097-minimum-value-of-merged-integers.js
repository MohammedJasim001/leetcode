/**
 * @param {number[]} nums
 * @return {number}
 */
var minMergedInteger = function (nums) {
    let minValue = Infinity
    for (i = 0; i < nums.length; i += 2) {
        const total = Number(String(nums[i]) + String(nums[i + 1]));
        if (total < minValue) {
            minValue = total
        }
    }
    return minValue
};