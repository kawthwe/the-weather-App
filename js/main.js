
let searchInput= document.getElementById('searchInput')


let findBtn = document.getElementById("findBtn");
let cityName = document.getElementById("city-name");
let condition = document.getElementById("condition");
let iconToday = document.getElementById("icon2");
let temp1 = document.getElementById("temp1");
let icon1 = document.getElementById("icon1");
let condition1 = document.getElementById("condition1");
let temp2 = document.getElementById("temp2");
let icon2 = document.getElementById("icon2");
let condition2 = document.getElementById("condition2");


findBtn.addEventListener("click", function () {
  let city = searchInput.value.trim();
  if (city === "") {
    alert("Pleas Enter city name...!");
    return;
  }
  getWeather(city);
});

function getWeather(city) {
  let apiKey = '3db50bc9f9f04a60b50165719252910';
  let url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`;

  let myHttp = new XMLHttpRequest();
  myHttp.open("GET", url, true);

  myHttp.onreadystatechange = function () {
    if (myHttp.readyState === 4) {
      if (myHttp.status === 200) {
        let data = JSON.parse(myHttp.responseText);
        displayWeather(data);
      } else {
        alert("The City Not Found");
      }
    }
  };
  myHttp.send();
}

function displayWeather(data) {
  cityName.textContent = data.location.name;
  condition.textContent = data.current.condition.text;
  iconToday.src = "https:" + data.current.condition.icon;

  let forecast1 = data.forecast.forecastday[1];
  temp1.textContent = forecast1.day.avgtemp_c + "°C";
  icon1.src = "https:" + forecast1.day.condition.icon;
  condition1.textContent = forecast1.day.condition.text;

  let forecast2 = data.forecast.forecastday[2];
  temp2.textContent = forecast2.day.avgtemp_c + "°C";
  icon2.src = "https:" + forecast2.day.condition.icon;
  condition2.textContent = forecast2.day.condition.text;
}
