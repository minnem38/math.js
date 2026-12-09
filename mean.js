const sum = require('./sum.js');

function mean(array) {
    const arraySum = sum(array);
    return arraySum / array.length;
}

module.exports = mean;