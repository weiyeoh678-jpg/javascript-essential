# Color collection methods: my answers

## 1. For each task in Part 2, which method did you use, and what was the output?

| Task | Method | Output |
| --- | --- | --- |
| 1. pink | find() | "pink" |
| 2. gray | findIndex() | 4 |
| 3. black | some() | true |
| 4. uppercase | map() | ["AQUA", "RED", "BLUE", "PINK", "GRAY", "CYAN", "BLACK"] |
| 5. one string |join(", ")  | "aqua, red, blue" |

## 2. What was the output of the seven calls in "Extra rules"?
pink
pink
not found
not found
[ 'green', 'yellow', 'purple', 'orange' ]
[ 'yellow', 'orange' ]
[]

## 3. A classmate must remove every size with more than four characters from `sizes`. What does this code print? Which size is wrong, and why? Give two ways to fix it.

```js
const sizes = ["small", "large", "medium", "tiny"];

for (let index = 0; index < sizes.length; index += 1) {
  if (sizes[index].length > 4) {
    sizes.splice(index, 1);
  }
}

console.log(sizes);
```
It will print "large", "tiny" and the wrong sizes is "large" is left in the array (it should have been removed). When index = 0 removes "small" (length 5) with splice(0, 1), "large" shifts down into index 0. On the next iteration, index += 1 moves to 1, skipping "large" completely. (After that, "medium" at index 1 is removed, "tiny" shifts to index 1, and the loop finishes.)
ways to fix it:Loop backwards with splice(): Start at sizes.length - 1, go down while index >= 0, and decrement index -= 1 so removing an item never shifts uninspected items past the loop cursor.


## 4. A classmate wants to print "Black is in the palette" when the palette has the color black. What does this code print? Why? Which method must they use?

```js
const palette = ["black", "white"];

const hasBlack = palette.filter(function (color) {
  return color === "black";
});

if (hasBlack === true) {
  console.log("Black is in the palette");
} else {
  console.log("No black");
}
```
It will print "no black" and this is because filter() always returns an array (["black"])Checking hasBlack === true is false because an array is not strictly equal to true (even though it is truthy). and the method is use some().