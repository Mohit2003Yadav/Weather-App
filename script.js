let apikey = "7790654658e699e0b823ad2e68807fb7";
let apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric";
let input = document.querySelector("input");
let temp = document.querySelector(".temp");
let city = document.querySelector(".city");
let btn = document.querySelector("button");
let wind = document.querySelector(".wind");
let humidity = document.querySelector(".humidity");

btn.addEventListener("click", () => {
  if (input.value == "") {
    alert("please enter location");
    return ;
  }
  console.log("button clicked");
  let place = input.value;
  getInfo(place);

  console.log("input empty");
 input.value="";
});

async function getInfo(place) {
  let weather = await fetch(apiurl + `&q=${place}` + `&appid=${apikey}`);
  let data = await weather.json();
  let temp1 = data.main.temp;
  let windspeed = data.wind.speed;
  let humidity1 = `${data.main.humidity}%`;

  humidity.innerHTML = humidity1;
  temp.innerHTML = ` ${temp1}°C`;
  wind.innerHTML = `${windspeed} km/h`;
  city.innerHTML = place;
  console.log("temprature", temp);
  console.log(data);
}
