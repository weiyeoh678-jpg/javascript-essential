const colors = [
  "red",
  "green",
  "blue",
  "yellow",
  "pink",
  "purple",
  "gray",
  "orange",
  "cyan",
  "white",
];

// Part 1: Change and select the colors

// 1. Print each color with forEach().
colors.forEach((color) => {
  console.log(color);
});

// 2. Predicate: true when color has more than 4 characters, false otherwise.
function colorLengthGreaterThanFour(color) {
  return color.length > 4;
}

// 3. Copy with slice(), then loop backwards and remove long names with splice().
const splicedColors = colors.slice();
for (let index = splicedColors.length - 1; index >= 0; index -= 1) {
  if (colorLengthGreaterThanFour(splicedColors[index])) {
    splicedColors.splice(index, 1);
  }
}

// 4. Use filter() with the predicate inverted so colors stays unchanged.
const shortColors = colors.filter(
  (color) => colorLengthGreaterThanFour(color) === false
);

// 5. Print splicedColors, shortColors, and colors.
console.log("splicedColors:", splicedColors);
console.log("shortColors:", shortColors);
console.log("colors:", colors);

// 6. Add "black" to the end of shortColors.
shortColors.push("black");

// 7. Add "aqua" to the beginning of shortColors.
shortColors.unshift("aqua");

// 8. Take the first three items of shortColors without mutating it.
const selectedColors = shortColors.slice(0, 3);

// 9. Print each item of selectedColors (aqua, red, blue).
selectedColors.forEach((color) => {
  console.log(color);
});

// Part 2: Choose a method for each task
// shortColors after step 7 is: ['aqua', 'red', 'blue', 'pink', 'gray', 'cyan', 'black']

// 1. First color equal to "pink"
const firstPink = shortColors.find((color) => color === "pink");
console.log("firstPink:", firstPink);

// 2. Index of "gray"
const grayIndex = shortColors.findIndex((color) => color === "gray");
console.log("grayIndex:", grayIndex);

// 3. Any color equal to "black"
const hasBlack = shortColors.some((color) => color === "black");
console.log("hasBlack:", hasBlack);

// 4. New array with each color in uppercase
const upperColors = shortColors.map((color) => color.toUpperCase());
console.log("upperColors:", upperColors);

// 5. One string from selectedColors with ", " separator
const selectedText = selectedColors.join(", ");
console.log("selectedText:", selectedText);

// Extra rules

function findColor(list, name) {
  const target = name.toLowerCase();
  const match = list.find((color) => color.toLowerCase() === target);
  return match !== undefined ? match : "not found";
}

function colorsLongerThan(list, length) {
  return list.filter((color) => color.length > length);
}

console.log(findColor(shortColors, "pink"));
console.log(findColor(shortColors, "Pink"));
console.log(findColor(shortColors, "brown"));
console.log(findColor([], "red"));
console.log(colorsLongerThan(colors, 5));
console.log(colorsLongerThan(colors, 6));
console.log(colorsLongerThan(shortColors, 4));