function calculate_old_price (newPrice, discount) {
    const divider = 100 - discount;
    const oldPriceSmall = newPrice / divider;
    return oldPriceSmall * 100;
}
module.exports = calculate_old_price;