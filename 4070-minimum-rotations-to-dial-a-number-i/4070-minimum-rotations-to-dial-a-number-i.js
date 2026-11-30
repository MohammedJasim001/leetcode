/**
 * @param {string} s
 * @return {number}
 */
var minRotations = function (s) {
    let ans = 0;
    let prev = 0;

    for (let i = 0; i < s.length; i++) {
        let curr = Number(s[i]);
        let d = Math.abs(curr - prev);

        ans += Math.min(d, 10 - d);

        prev = curr;
    }

    return ans;
};