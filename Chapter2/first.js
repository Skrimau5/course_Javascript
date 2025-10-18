// Note:
// let is used for variables where the value will change.
// const is used for variables where the value will stay constant.
// camelCase is used for naming variables and functions in JavaScript, ej: myVariableName, myFunctionName().
// PascalCase is used for naming classes in JavaScript, ej: MyClassName.
// snake_case is not commonly used in JavaScript, but it is sometimes used for constants, ej: MY_CONSTANT_VALUE.
// kebab-case is not used in JavaScript variable or function names, as hyphens are not allowed in identifiers. ej: my-variable-name (invalid in JS).

let myName = "Spiderman";
let myColor = "red";
const myLocation = "New York";
const myMood = "happy";

console.log("My name is " + myName);
console.log("My favorite color is " + myColor);
console.log("I live in " + myLocation);
console.log("I am feeling " + myMood);

myName = "Ironman";
myColor = "gold";

console.log("My name is now " + myName);
console.log("My favorite color is now " + myColor);