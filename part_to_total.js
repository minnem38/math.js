function part_to_total (part, percentage) {
    const onePercent = part / percentage;
    return onePercent * 100;
}
module.exports = part_to_total;