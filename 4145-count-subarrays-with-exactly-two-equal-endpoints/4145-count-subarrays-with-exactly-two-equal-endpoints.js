/**
 * @param {number[]} nums
 * @return {number}
 */
var countSubarrays = function (nums) {
    const freq = {}
    let count = 0

    for (let i = 0; i < nums.length; i++) {
        freq[nums[i]] = freq[nums[i]] + 1 || 1
    }

    for (x in freq) {
        if (freq[x] > 0) {
            count += freq[x] - 1
        }
    }

    return count
};