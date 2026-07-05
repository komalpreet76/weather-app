const searchBtn = document.getElementById("searchBtn");
const bgVideo = document.getElementById("bgVideo");

searchBtn.addEventListener("click", () => {

    const city = document.getElementById("cityInput").value.trim();

    if (city === "") {
        alert("Please enter a city");
        return;
    }

    getWeather(city);

});

async function getWeather(city) {

    try {

        // Geocoding API
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("City not found");
            return;
        }

        const lat = geoData.results[0].latitude;
        const lon = geoData.results[0].longitude;

        // Weather API
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);
        const data = await weatherResponse.json();

        console.log(data);
        console.log("Weather Code:", data.current.weather_code);

        // City
        document.getElementById("city").innerText = city;

        // Temperature
        document.getElementById("temp").innerText =
            Math.round(data.current.temperature_2m) + "°";

        let weatherText = "Sunny ☀️";
        let video = "videos/sunny.mp4";

        const code = data.current.weather_code;

        if (code == 0) {

            weatherText = "Sunny ☀️";
            video = "videos/sunny.mp4";

        }

        else if (code >= 1 && code <= 3) {

            weatherText = "Cloudy ☁️";
            video = "videos/cloudy.mp4";

        }

        else if (code >= 45 && code <= 48) {

            weatherText = "Fog 🌫️";
            video = "videos/cloudy.mp4";

        }

        else if (code >= 51 && code <= 67) {

            weatherText = "Rainy 🌧️";
            video = "videos/rainy.mp4";

        }

        else if (code >= 71 && code <= 86) {

            weatherText = "Snow ❄️";
            video = "videos/snow.mp4";

        }

        else if (code >= 95) {

            weatherText = "Thunderstorm ⛈️";
            video = "videos/rainy.mp4";

        }

        // Change Background Video
        bgVideo.src = video;
        bgVideo.load();
        bgVideo.play();

        // Weather Status
        document.getElementById("status").innerText = weatherText;

        // 7 Day Forecast
        const forecast = document.getElementById("forecast");
        forecast.innerHTML = "";

        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        for (let i = 0; i < 7; i++) {

            const date = new Date(data.daily.time[i]);

            const day = dayNames[date.getDay()];

            forecast.innerHTML += `

            <div class="day">

                <h3>${day}</h3>

                <p>🌤️</p>

                <span>${Math.round(data.daily.temperature_2m_max[i])}°</span>

            </div>

            `;
        }

    }

    catch (error) {

        console.error(error);
        alert("Unable to fetch weather");

    }

}


getWeather("Chandigarh");