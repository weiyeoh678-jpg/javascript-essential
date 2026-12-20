# Array methods: my answers

## 1. A classmate wants an array with the name of each item: `[ 'pen', 'bag' ]`. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "pen", price: 5 },
  { name: "bag", price: 30 },
];

const names = cart.forEach(function (item) {
  return item.name;
});

console.log(names);
```
what the code print: undefined.
why: because it ignore the return item.name inside the callback.
which method to use: map (cart.map((item) => item.name)). 


## 2. A classmate wants the price of the first item that costs less than RM10. What does this code print? Why? Which method must they use?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
  { name: "pencil", price: 8 },
];

const cheap = cart.filter(function (item) {
  return item.price < 10;
});

console.log(cheap.price);
```
The code will print: undifined
why: filter returns an array ([{ name: "pen", price: 5 }, { name: "pencil", price: 8 }]), and arrays do not have a .price property.
Method to use: find (const cheap = cart.find((item) => item.price < 10); console.log(cheap?.price);

## 3. A classmate wants the labels of the items of RM10 or less: `[ 'pen RM5' ]`. They put `map` before `filter`. What does this code print? Why? What do they change?

```js
const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

const labels = cart
  .map(function (item) {
    return item.name + " RM" + item.price;
  })
  .filter(function (label) {
    return label.price <= 10;
  });

console.log(labels);
```
The code will print: [] (an empty array)
The code must print: map turns each object into a string 
Why: this is because Strings have no .price property, so label.price is undefined, and undefined <= 10 is false for every element.
It must change to: Filter the objects first (using item.price <= 10), then map to the "name RMprice"
const labels = cart
  .filter((item) => item.price <= 10)
  .map((item) => `${item.name} RM${item.price}`);


## 4. `getPrice` must return the price of the item with the name `name`. What do the two calls print? What must the function do when the item is not in the cart?

```js
function getPrice(cart, name) {
  const found = cart.find(function (item) {
    return item.name === name;
  });
  return found.price;
}

const cart = [
  { name: "notebook", price: 12 },
  { name: "pen", price: 5 },
];

console.log(getPrice(cart, "pen"));
console.log(getPrice(cart, "ruler"));
```
The two calls will print: getPrice(cart, "pen") → 5
The function will getPrice(cart, "ruler") → throws a TypeError (Cannot read properties of undefined (reading 'price')), because find returns undefined when no item matches.
When the item is not in the cart it must print Guard against undefined—for example, return null or undefined (or a clear message/default):
function getPrice(cart, name) {
  const found = cart.find((item) => item.name === name);
  return found ? found.price : null;
}


## 5. The receipt must show the names as `notebook, pen, bag`. A classmate writes this code. What does it print? What do they change?

```js
const names = ["notebook", "pen", "bag"];
console.log(names.toString());
```
It must print,"notebook,pen,bag"
why this is because, Array.prototype.toString() joins elements with "," by default.
change to Use .join(", ").

## 6. `showBargains(cart, maxPrice)` returns one line with every item that costs `maxPrice` or less, for example `pen RM5, pencil RM8`, or `No bargains today` when there are none. A classmate's version keeps the items with `item.price < maxPrice`. Which call in this table gives a wrong result with their version? What does it return?

The cart is notebook RM12, pen RM5, bag RM30 and pencil RM8.

| Call | Result |
| --- | --- |
| `showBargains(cart, 10)` | `pen RM5, pencil RM8` |
| `showBargains(cart, 12)` | `notebook RM12, pen RM5, pencil RM8` |
| `showBargains(cart, 4)` | `No bargains today` |
| `showBargains([], 10)` | `No bargains today` |
Wrong call: showBargains(cart, 12)
What it returns with their version: "pen RM5, pencil RM8" (it drops notebook RM12 because 12 < 12 is false, even though the rule requires maxPrice or less).


## 7. In the challenge, `makeSaleCart(cart, discount)` returns a new cart in which each item costs `discount` less, and it must not change `cart`. A classmate writes this version. What are the three lines of output? Which rule does it break, and why?

```js
function makeSaleCart(cart, discount) {
  return cart.map(function (item) {
    item.price = item.price - discount;
    return item;
  });
}

const cart = [{ name: "pen", price: 5 }];
const saleCart = makeSaleCart(cart, 1);

console.log(cart[0].price);
console.log(saleCart === cart);
console.log(saleCart[0] === cart[0]);
```
The 3 line output is 
4 (cart[0].price was mutated from 5 to 4)

false (saleCart === cart is false because map creates a new outer array)

true (saleCart[0] === cart[0] is true because the callback returned the same object reference)

Rule broken & why: It breaks the immutability / no-mutation requirement (must not change cart). Even though map allocates a new array, item.price = item.price - discount mutates the shared object in place, so cart still changes.