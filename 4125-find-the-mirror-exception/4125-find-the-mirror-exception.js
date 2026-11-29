/**
 * @param {number[]} nums
 * @return {number}
 */
var findMirrorException = function (nums) {
    const set = new Set(nums);

    function reverseNumber(num) {
        let reversed = 0;

        while (num > 0) {
            reversed = reversed * 10 + (num % 10);
            num = Math.floor(num / 10);
        }

        return reversed;
    }

    for (const num of nums) {
        if (!set.has(reverseNumber(num))) {
            return num;
        }
    }

    return -1;
};