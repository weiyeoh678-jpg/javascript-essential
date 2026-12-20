const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
  { name: "pencil", price: 8 },
];

function makeSaleCart(cart, discount) {
  return cart.map((item) => ({
    name: item.name,
    price: Math.max(0, item.price - discount),
  }));
}

console.log(makeSaleCart(cart, 6));
console.log(cart);

