// 1. 
var celsius = 25;
var fahrenheit = celsius * 9 / 5 + 32;

console.log(fahrenheit);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 2.
var daysInMonth = 30;

var hoursInMonth = daysInMonth * 24;
var minutesInMonth = hoursInMonth * 60;

console.log(hoursInMonth);
console.log(minutesInMonth);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 3.
var health = 100;
var energy = 80;

health -= 20;
energy -= 15;

console.log(health);
console.log(energy);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 4.
var totalPrice = 1000;
var discount = 0.1;

var discountedPrice = totalPrice * (1 - discount);

console.log(discountedPrice);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 5.
const floatNumber = 12.78;
const roundedDown = Math.floor(floatNumber);

console.log(roundedDown);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 6.
const floatString = "45.67";
const parsedFloat = parseFloat(floatString);

console.log(parsedFloat);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 7.
const intString = "123";
const parsedInt = parseInt(intString);

console.log(parsedInt);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 8.
var number = 64;
var sqrtNumber = Math.sqrt(number);

console.log(sqrtNumber);

console.log("~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~-~")

// 9.
const integer = 42;
const stringNumber = "256";
const convertedInt = parseInt(stringNumber);

console.log(convertedInt);

const convertedString = integer.toString();

console.log(convertedString);