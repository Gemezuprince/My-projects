// // DATA TYPES
// let p = 16;
// console.log(typeof p)

// let lastName = "Johnson"
// console.log(typeof lastName)
// let isHappy = false
// console.log(typeof isHappy)
// const cars = ["Jeep","Camry","Volvo"]
// console.log(typeof cars)

// let x = 200;
// let y = 35;
// function sum(num1, num2) {
//   console.log(num1 + num2);
// }
// sum(200,35)

// // SUM FUNCTION WITH ARROW HEAD
//   // const sum = (num1, num2) => console.log(num1 + num2)
//   // sum(25,25)
//   // sum(100,3500)
  
//   // function greet (name) {
//   //   return "Hello " + name
//   // }
//   // console.log(greet("Prince"))
  
//   let greet = (name) => {
//     console.log("You are welcome " + name);
//   }
//   greet("Prince")
//   greet("Blessing")
  
// // IF CONDITION
// let age = 16;

// if (age >= 18) {
//     console.log("You are an adult.");
// } else {
//   console.log("You are not an adult.");
// }
// // COMPARISION
// let m = 500;
// let q = 400;
// console.log(m > q);

// let hour = 23;

// if (hour < 10) {
//   console.log(greeting = "Good morning")
// } else if (hour < 20) {
//   console.log(greeting = "Good day")
// } else {
//   console.log(greeting = "Good evening")
// }


const colors = ["orange", "brown", "green"];
let index = 0;

function changeColor(){

document.getElementById("pro-second").style.backgroundColor = colors[index];

index++;

if(index >= colors.length){
index = 0;
}
}

function resetColor(){
document.getElementById("pro-second").style.backgroundColor = "";
}


let count = 0;
function updateDisplay(){
const display = document.getElementById("display");
display.textContent = count;
display.classList.add("pop");
setTimeout(()=>{
display.classList.remove("pop");
},200);
}

function increase(){
count++;
updateDisplay();
}

function decrease(){
count--;
updateDisplay();
}

function resetCount(){
count = 0;
updateDisplay();
}

// Submission Response 
function validateForm(event) {
  event.preventDefault();
  
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let comment = document.getElementById("comment").value;

if (name === "") {
    alert("Name is required");
    return false;
  }

  if (email === "") {
    alert("Email is required");
    return false;
  }
  
  if (comment.length < 10) {
    alert("Comment must be at least 10 characters");
    return false;
  }

  alert("Form submitted successfully");
  return true;
}

// Weather App

document.getElementById("cityInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    getWeather();
  }
});

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    document.getElementById("errorMsg").textContent = "Please enter a city name.";
    document.getElementById("errorMsg").style.display = "block";
    return;
  }
  document.getElementById("weatherResult").style.display = "none"; 
  document.getElementById("errorMsg").style.display = "none";
  document.getElementById("loadingMsg").style.display = "block";

try {
    const response = await fetch(    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();
   document.getElementById("loadingMsg").style.display = "none";

    if (data.cod === "404") {
      document.getElementById("errorMsg").textContent = "City not found. Check the spelling.";
      document.getElementById("errorMsg").style.display = "block";
      return;
    }

    if (data.cod === 401) {
      document.getElementById("errorMsg").textContent = "Invalid API key.";
      document.getElementById("errorMsg").style.display = "block";
      return;
    }

    displayWeather(data);

  } 
catch (error) {
    document.getElementById("loadingMsg").style.display = "none";
    document.getElementById("errorMsg").textContent = "Something went wrong. Check your connection.";
    document.getElementById("errorMsg").style.display = "block";
  }
}

function displayWeather(data) {
  document.getElementById("cityName").textContent = data.name;
  document.getElementById("country").textContent = data.sys.country;
  document.getElementById("temp").textContent = Math.round(data.main.temp) + "°C";
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("feelsLike").textContent = "Feels like: " + Math.round(data.main.feels_like) + "°C";
  document.getElementById("humidity").textContent = "Humidity: " + data.main.humidity + "%";
  document.getElementById("wind").textContent = "Wind: " + data.wind.speed + " m/s";
  document.getElementById("visibility").textContent = "Visibility: " + (data.visibility / 1000) + " km";

  const iconCode = data.weather[0].icon;
  document.getElementById("weatherIcon").src = 
    `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  document.getElementById("weatherResult").style.display = "block";

}