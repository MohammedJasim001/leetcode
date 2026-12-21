/**
 * @param {string} word
 * @param {string} chars
 * @param {number[]} limits
 * @return {number}
 */
var calculateScore = function (word, chars, limits) {
    let count = 0
    for (i = 0; i < chars.length; i++) {
        for (j = 0; j < word.length; j++) {
            if (chars[i] === word[j]) {
                if (limits[i] > 0) {
                    count++
                    limits[i] -= 1
                }
            }
        }
    }
    return count
};