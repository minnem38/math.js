function linearPredict(x1, y1, x2, y2, x3){
    const xDifference = x2 - x1;
    const yDifference = y2 - y1
    const jumpValue = yDifference / xDifference;
    const multiplier = x3 - x1;
    const y3 = y1 + (jumpValue * multiplier);
    return y3

}
module.exports = linearPredict;