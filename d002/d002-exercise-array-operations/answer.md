# Array operations: my answers

## 1. In the required sequence, before the extra rules: does each method change `favoriteFoods`? What does it return? What does the array have after it?

Answer this question before you start the extra rules.

| Method | Changes favoriteFoods? | Returns | Array after |
| --- | --- | --- | --- |
| push | yes | 6 | ["pizza", "sushi", "nasi lemak", "roti canai", "ice cream", "laksa"] |
| pop | yes | "laksa"| ["pizza", "sushi", "nasi lemak", "roti canai", "ice cream"] |
| shift | yes | "pizza" | ["sushi", "nasi lemak", "roti canai", "ice cream"] |
| unshift | yes | 5 | ["cendol", "sushi", "nasi lemak", "roti canai", "ice cream"] |
| splice | yes | ["sushi"] | ["cendol", "nasi lemak", "roti canai", "ice cream"] |
| slice | no | ["cendol", "nasi lemak", "roti canai"] | ["cendol", "nasi lemak", "roti canai", "ice cream"] |

## 2. What was the output of the lines in "Extra rules"?
kuih
satay
undefined
No items.
[ 'kopi', 'sirap' ]
1. teh tarik
2. milo
[ 'teh tarik', 'milo' ]

## 3. A classmate wants the first two foods in a new array, and wants to keep `foods` as it is. What are the two lines of output? What went wrong, and which method must they use?

```js
const foods = ["pizza", "sushi", "laksa", "cendol"];
const firstTwo = foods.splice(0, 2);
console.log(firstTwo);
console.log(foods);
```
wrong:splice(0, 2) mutates foods by deleting "pizza" and "sushi" from the original array instead of leaving it intact.
method to use: Use foods.slice(0, 2) instead, which returns a new array with the first two items while keeping foods unchanged

## 4. What happens on each line of this code? Why does the `push()` work, but line 4 does not?

```js
const foods = ["pizza", "sushi"];
foods.push("laksa");
console.log(foods);
foods = ["cendol"];
console.log(foods);
```
Line 1: Declares a const variable foods referencing ["pizza", "sushi"].

Line 2: Mutates the existing array by adding "laksa" at the end (and returns 3).

Line 3: Logs [ 'pizza', 'sushi', 'laksa' ].

Line 4: Fails with a TypeError (Assignment to constant variable.) because it tries to reassign foods to a new array (["cendol"]).

Line 5: Does not execute because line 4 throws an error.