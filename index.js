// DATA TYPES
let p = 16;
console.log(typeof p)

let lastName = "Johnson"
console.log(typeof lastName)
let isHappy = false
console.log(typeof isHappy)
const cars = ["Jeep","Camry","Volvo"]
console.log(typeof cars)

let x = 200;
let y = 35;
function sum(num1, num2) {
  console.log(num1 + num2);
}
sum(200,35)

// SUM FUNCTION WITH ARROW HEAD
  // const sum = (num1, num2) => console.log(num1 + num2)
  // sum(25,25)
  // sum(100,3500)
  
  // function greet (name) {
  //   return "Hello " + name
  // }
  // console.log(greet("Prince"))
  
  let greet = (name) => {
    console.log("You are welcome " + name);
  }
  greet("Prince")
  greet("Blessing")
  
// IF CONDITION
let age = 16;

if (age >= 18) {
    console.log("You are an adult.");
} else {
  console.log("You are not an adult.");
}
// COMPARISION
let m = 500;
let q = 400;
console.log(m > q);

let hour = 23;

if (hour < 10) {
  console.log(greeting = "Good morning")
} else if (hour < 20) {
  console.log(greeting = "Good day")
} else {
  console.log(greeting = "Good evening")
}
