# Array and loop problems: my answers

## 1. What was the output of the required tests, before the extra rules?
55
30
HelloWorldinJavaScript
3
0
0

0

## 2. What was the output of the nine calls in "Extra rules"?
4
0
8
-4
Hello World in JavaScript
one

null
0

## 3. A classmate's `sumArray` must return the sum of all the numbers in the array. What does `sumArray([1, 2, 3])` print with this version? In which iteration does it go wrong, and why? Which character do you change to fix it?

```js
function sumArray(numbers) {
  let total = 0;
  for (let index = 0; index <= numbers.length; index += 1) {
    total = total + numbers[index];
  }
  return total;
}

console.log(sumArray([1, 2, 3]));
```
The Output is `NaN`
- The wrong part is on the 4th iteration (index = 3), and this is because the condition "index <= numbers.length" and lets index reach 3., is undefined,then 6 + undefined produces NaN. and the way to fix it is to belete the '=' in '<=' and change it to index < numbers.length.

## 4. A classmate's function must return how many items of `letters` are exactly the same as `specificLetter`. What happens when you call it? Why? How do you fix it?

```js
function countSpecificLetterFrequency(letters, specificLetter) {
  for (let index = 0; index < letters.length; index += 1) {
    let count = 0;
    if (letters[index] === specificLetter) {
      count = count + 1;
    }
  }
  return count;
}

console.log(countSpecificLetterFrequency(["a", "b", "a"], "a"));
```
when i call it will become a ReferenceError: count is not defined and this is because count is created inside the for loop, so it resets to 0 every round and disappears once the loop ends—return count outside can't see it.