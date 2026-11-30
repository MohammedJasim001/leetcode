/**
 * @param {string} s
 * @return {number}
 */
var minRotations = function (s) {
    let ans = 0
    s = "0" + s
    for (i = 0; i < s.length - 1; i++) {
        let d = Math.abs(s[i] - s[i + 1])
        ans += (Math.min(d, 10 - d))
    }
    return ans
};