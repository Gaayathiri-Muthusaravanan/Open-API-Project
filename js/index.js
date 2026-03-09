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
let lat;
let lon;
function locationDisplay(cityName){
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=10&language=en&format=json`)
     .then(response=>response.json())
     .then(data => {
        console.log(data);
        locationDiv.textContent = data.results[0].name +  ", "+data.results[0].country;
        const city = data.results[0];
        lat= city.latitude;
        lon = city.longitude;
        const navMenu = document.getElementById("navMenu");

        navMenu.innerHTML = `
            <button id="showTemp">Temperature</button>
            <button id="showCondition">Weather Condition</button>`;

        document.getElementById("showTemp").addEventListener("click", function(){
    weatherTemperature(lat, lon);
});

document.getElementById("showCondition").addEventListener("click", function(){
    weatherCondition(lat, lon);
});

        
     });

}

function weatherTemperature(lat, lon){
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`)
    .then(response => response.json())
    .then(data=>{
        const temp = data.current.temperature_2m;

        document.getElementById("currentWeatherContainer").innerHTML = `${temp}°C`;
    });
}
function weatherCondition(lat, lon){
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=weathercode`)
    .then(response => response.json())
    .then(data=>{

        const weatherCode = data.current.weathercode;
        let condition = "";
        let img = "";

        if(weatherCode === 0){
            condition = "Sunny";
            img = "/images/Sunny.png";
        }
        else if(weatherCode <= 3){
            condition = "Cloudy";
            img = "/images/Cloudy.png";
        }
        else{
            condition = "Rainy";
            img = "/images/Rainy.png";
        }
        weatherImg.src = img;

        document.getElementById("currentWeatherContainer").innerHTML = condition;
    });
}


