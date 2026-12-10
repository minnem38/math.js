function percental_differences(a, b) {
    const diffNumber = b - a;
    const diffPercent = diffNumber / a ;
    return diffPercent * 100;
}
module.exports = percental_differences;