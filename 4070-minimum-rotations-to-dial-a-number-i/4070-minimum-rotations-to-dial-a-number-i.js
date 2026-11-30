/**
 * @param {string} s
 * @return {number}
 */
var minRotations = function (s) {
    let ans = 0
    let prev = 0

    for (i = 0; i < s.length ; i++) {
        let d = Math.abs(prev - s[i])
        ans += (Math.min(d, 10 - d))
        prev = s[i]
    }
    
    return ans
};