/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function (nums) {
    const freq = {}
    let count = 0

    for (let i = 0; i < nums.length; i++) {
        freq[nums[i]] = freq[nums[i]] + 1 && count++ || 1
    }

    return count
};