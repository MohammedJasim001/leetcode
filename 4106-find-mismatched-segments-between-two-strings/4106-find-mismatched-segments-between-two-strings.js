/**
 * @param {string} s1
 * @param {string} s2
 * @return {string[][]}
 */
var findMismatchedSegments = function (s1, s2) {
    let from = 0
    let count = 0
    let result = []
    for (i = 0; i < s1.length; i++) {
        if (s1[i] !== s2[i]) {
            if (count === 0) {
                from = i
            }
            count += 1
        }
        if (s1[i] === s2[i] || i === s1.length - 1) {
            if (count > 0) {
                let s1sub = s1.substr(from, count)
                let s2sub = s2.substr(from, count)
                result.push([s1sub, s2sub])
            }
            from = 0
            count = 0
        }

    }
    return result
};