const getWeather = document.querySelector("form")
const locationDiv = document.getElementById("locationDisplay");
  const cityInput = document.getElementById("getCityName");
  const weatherImg = document.getElementById("weatherImage");
getWeather.addEventListener("submit", function(e){
    e.preventDefault();
    const cityName = cityInput.value;
    console.log(cityName);
    locationDisplay(cityName);

    

});
function locationDisplay(cityName){
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`)
     .then(response=>response.json())
     .then(data => {
        console.log(data);
        locationDiv.textContent = data.results[0].name +  ", "+data.results[0].country;
        const city = data.results[0];
        const lat = city.latitude;
        const lon = city.longitude;
        weatherStatement(lat, lon);
     });

}
function weatherStatement(lat, lon){
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,windspeed_10m,weathercode`)
        .then(response =>response.json())
        .then(data => {
            console.log(data);
            const temp = data.current.temperature_2m;
            const windSpeed = data.current.windspeed_10m;
            const weatherCode = data.current.weathercode;
            let condition = "";
            let imagePath = "";
            if(weatherCode === 0){
                condition = "Sunny";
                imagePath = "images/Sunny.png";
            }
            else if(weatherCode <= 3){
                condition = "Cloudy";
                imagePath = "images/Cloudy.png";
            }
            else{
                condition = "Rainy";
                imagePath = "images/Rainy.png";
            }
            weatherImg.src = imagePath;

            document.getElementById("currentWeatherContainer").innerHTML = 
             `Temperature : ${temp}°C <br> 
              Wind Speed : ${windSpeed}km/h <br>
              Condition : ${condition}`

        });

}



