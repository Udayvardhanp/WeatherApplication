let searchicon = document.getElementById("search_icon");

searchicon.addEventListener("click", async () => {
  let searchvalue = document.getElementById("search_inputbox").value;
  let apiKey = "a081f5525f5f4d9afbcfea553d67670e"; 
  let weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${searchvalue}&appid=${apiKey}&units=metric`;

  let response = await fetch(weatherURL);
  let data = await response.json();

    console.log(searchvalue);
    console.log(data);

    document.getElementById("location_heading").textContent=data.name;
    document.getElementById("weather_condition_state").textContent=data.weather[0].description;
    document.getElementById("number_container").textContent=parseInt(data.main.temp);
    document.getElementById("humidity_value_heading").textContent=`${data.main.humidity}%`;
    document.getElementById("wind_value_heading").textContent=`${data.wind.speed}km/hr`;


    let weatherId = data.weather[0].id;
    let imageElement = document.getElementById("image_block");

    if (weatherId >= 200 && weatherId < 300) {
        imageElement.src = "/asserts/images/weatherThunderstorm.png"; //thunderstroms
    } else if (weatherId >= 300 && weatherId < 600) {
        imageElement.src = "/asserts/images/weatherDrizzle.png"; //drizzling
    } else if (weatherId >= 500 && weatherId < 531) {
        imageElement.src = "/asserts/images/weatherHeavyrain.png"; //heavyrain
    } else if (weatherId >= 600 && weatherId < 622) {
        imageElement.src = "/asserts/images/weatherSnow.png"; //snow
    } else if (weatherId >= 701 && weatherId < 781) {
        imageElement.src = "/asserts/images/weatherAtmosphere.png"; //Atmosphere
    } else if (weatherId==800) {
        imageElement.src = "/asserts/images/weatherSunny.png"; //sunny
    } else {
        imageElement.src = "/asserts/images/weatherCloudy.png"; //cloudy
    }
});
