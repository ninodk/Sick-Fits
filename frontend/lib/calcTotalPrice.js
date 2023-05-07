export default function calcTotalPrice(cart) {
  // start the value at 0 bcs we want to start the price or how many cents at the start
  // tally -> accumulator of the reduce function (tussenresultaat)
  return cart.reduce((tally, cartItem) => {
    if (!cartItem.product) return tally; // products can be deleted but they could still be in your cart
    // console.log(tally, cartItem.quantity, cartItem.product.price);
    return tally + cartItem.quantity * cartItem.product.price;
  }, 0);
}
