const favoriteFoods = [
  "pizza",
  "sushi",
  "nasi lemak",
  "roti canai",
  "ice cream",
];

function printItems(items) {
  if (items.length === 0) {
    console.log("No items");
  } else {
    for (let i = 0; i < items.length; i++) {
      console.log((i + 1) + ". " + items[i]);
    }
  }
}

printItems(favoriteFoods);


console.log(favoriteFoods.push("laksa"));
printItems(favoriteFoods);

console.log(favoriteFoods.pop());
printItems(favoriteFoods);

console.log(favoriteFoods.shift());
printItems(favoriteFoods);

console.log(favoriteFoods.unshift("cendol"));
printItems(favoriteFoods);

console.log(favoriteFoods.splice(1, 1));
printItems(favoriteFoods);

const selectedFoods = favoriteFoods.slice(0, 3);

console.log(favoriteFoods);
console.log(selectedFoods);

const snacks = ["satay", "kuih"];
console.log(snacks.pop());
console.log(snacks.shift());
console.log(snacks.pop());
printItems(snacks);

const drinks = ["teh tarik", "kopi", "sirap", "milo"];
console.log(drinks.splice(1, 2));
printItems(drinks);
console.log(drinks.slice(0, 5));