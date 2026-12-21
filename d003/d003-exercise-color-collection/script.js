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


colors.forEach((color) => {
  console.log(color);
});

function colorLengthGreaterThanFour(color) {
  return color.length > 4;
}

const splicedColors = colors.slice();
for (let index = splicedColors.length - 1; index >= 0; index -= 1) {
  if (colorLengthGreaterThanFour(splicedColors[index])) {
    splicedColors.splice(index, 1);
  }
}

const shortColors = colors.filter(
  (color) => colorLengthGreaterThanFour(color) === false
);

console.log("splicedColors:", splicedColors);
console.log("shortColors:", shortColors);
console.log("colors:", colors);

shortColors.push("black");

shortColors.unshift("aqua");

const selectedColors = shortColors.slice(0, 3);

selectedColors.forEach((color) => {
  console.log(color);
});

const firstPink = shortColors.find((color) => color === "pink");
console.log("firstPink:", firstPink);

const grayIndex = shortColors.findIndex((color) => color === "gray");
console.log("grayIndex:", grayIndex);

const hasBlack = shortColors.some((color) => color === "black");
console.log("hasBlack:", hasBlack);

const upperColors = shortColors.map((color) => color.toUpperCase());
console.log("upperColors:", upperColors);

const selectedText = selectedColors.join(", ");
console.log("selectedText:", selectedText);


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