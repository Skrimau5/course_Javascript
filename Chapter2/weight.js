// toFixed is used to limit the number of decimal places in the output ej: weightMoon.toFixed(2)

let weightEarth = 70; // weight on Earth in kg
let gravityMoon = 0.165; // Moon's gravity relative to Earth
let gravityMars = 0.377; // Mars' gravity relative to Earth

let weightMoon = weightEarth * gravityMoon;
let weightMars = weightEarth * gravityMars;

console.log("Weight on Earth: " + weightEarth + " kg");
console.log("Weight on Moon: " + weightMoon.toFixed(2) + " kg");
console.log("Weight on Mars: " + weightMars.toFixed(2) + " kg");

// --------------------------

const earthWeight = 210;
const marsWeight = earthWeight * 0.38;

console.log("Your weight on Earth is " + earthWeight + " pounds.");
console.log("Your weight on Mars is " + marsWeight + " pounds.");