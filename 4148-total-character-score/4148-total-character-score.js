/**
 * @param {string} word
 * @param {string} chars
 * @param {number[]} limits
 * @return {number}
 */
var calculateScore = function (word, chars, limits) {
    let total = 0
    for (let i = 0; i < chars.length; i++) {
        let count = 0
        for (let j = 0; j < word.length; j++) {
            if (chars[i] === word[j]) {
                count++
            }
        }
        total += Math.min(count, limits[i])
    }
    return total
};