// =====================================================
// ECOPULSE - JAVASCRIPT
// =====================================================


// =====================================================
// STEP 1: GET HTML ELEMENTS
// =====================================================

// Get the city input box
const cityInput = document.getElementById("city");

// Get the search button
const searchBtn = document.getElementById("searchBtn");

// Get the result section
const result = document.getElementById("result");

// Get loading message
const loading = document.getElementById("loading");

// Get error message
const error = document.getElementById("error");

// Get individual result elements
const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const condition = document.getElementById("condition");
const aqi = document.getElementById("aqi");
const aqiStatus = document.getElementById("aqiStatus");
const uvIndex = document.getElementById("uvIndex");
const uvRisk = document.getElementById("uvRisk");
const ecoTip = document.getElementById("ecoTip");
const lastUpdated = document.getElementById("lastUpdated");


// =====================================================
// STEP 2: ADD EVENT
// =====================================================

// When the button is clicked,
// run the checkEnvironment function
searchBtn.addEventListener("click", checkEnvironment);


// =====================================================
// STEP 3: CREATE MAIN FUNCTION
// =====================================================

async function checkEnvironment() {

    // Get the value typed by the user
    const city = cityInput.value.trim();

    // Check whether the user entered a city
    if (city === "") {

        alert("Please enter a city name.");

        return;
    }


    // Show loading message
    loading.style.display = "block";

    // Hide previous error
    error.style.display = "none";


    try {

        // =================================================
        // STEP 4: GET CITY COORDINATES
        // =================================================

        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;


        // Send request to geocoding API
        const geoResponse = await fetch(geoURL);


        // Convert API response into JSON
        const geoData = await geoResponse.json();


        // Check whether city was found
        if (!geoData.results || geoData.results.length === 0) {

            throw new Error("City not found");
        }


        // Get first matching city
        const location = geoData.results[0];


        // Get latitude
        const latitude = location.latitude;


        // Get longitude
        const longitude = location.longitude;


        // Get actual city name returned by API
        const actualCityName = location.name;


        // =================================================
        // STEP 5: WEATHER API
        // =================================================

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,uv_index`;


        // Send request to weather API
        const weatherResponse = await fetch(weatherURL);


        // Convert response to JSON
        const weatherData = await weatherResponse.json();


        // Get current weather object
        const currentWeather = weatherData.current;


        // =================================================
        // STEP 6: DISPLAY CITY
        // =================================================

        cityName.textContent = actualCityName;


        // =================================================
        // STEP 7: DISPLAY TEMPERATURE
        // =================================================

        temperature.textContent =
            currentWeather.temperature_2m;


        // =================================================
        // STEP 8: DISPLAY HUMIDITY
        // =================================================

        humidity.textContent =
            currentWeather.relative_humidity_2m;


        // =================================================
        // STEP 9: CONVERT WEATHER CODE
        // =================================================

        const weatherCondition =
            getWeatherCondition(currentWeather.weather_code);


        // Display weather condition
        condition.textContent = weatherCondition;


        // =================================================
        // STEP 10: DISPLAY UV INDEX
        // =================================================

        uvIndex.textContent =
            currentWeather.uv_index;


        // Determine UV risk
        const risk =
            getUVRisk(currentWeather.uv_index);


        // Display UV risk
        uvRisk.textContent = risk;


        // =================================================
        // STEP 11: AIR QUALITY DEMO
        // =================================================

        // For now we generate a simple demo AQI value
        const demoAQI =
            Math.floor(Math.random() * 100) + 1;


        // Display AQI
        aqi.textContent = demoAQI;


        // Determine AQI status
        aqiStatus.textContent =
            getAQIStatus(demoAQI);


        // =================================================
        // STEP 12: ECO TIP
        // =================================================

        ecoTip.textContent =
            getEcoTip(currentWeather.temperature_2m);


        // =================================================
        // STEP 13: LAST UPDATED
        // =================================================

        const currentTime =
            new Date();


        lastUpdated.textContent =
            currentTime.toLocaleTimeString();


        // =================================================
        // STEP 14: SHOW RESULT
        // =================================================

        result.style.display = "block";


    } catch (err) {

        // Display error message
        error.textContent =
            "❌ Unable to find environmental data.";

        error.style.display =
            "block";

        console.error(err);

    } finally {

        // Hide loading message
        loading.style.display =
            "none";
    }
}


// =====================================================
// STEP 15: WEATHER CONDITION FUNCTION
// =====================================================

function getWeatherCondition(code) {

    if (code === 0) {
        return "Clear Sky ☀️";
    }

    if (code === 1 || code === 2 || code === 3) {
        return "Partly Cloudy 🌤️";
    }

    if (code === 45 || code === 48) {
        return "Foggy 🌫️";
    }

    if (code >= 51 && code <= 67) {
        return "Rainy 🌧️";
    }

    if (code >= 71 && code <= 77) {
        return "Snowy ❄️";
    }

    if (code >= 80 && code <= 82) {
        return "Rain Showers 🌦️";
    }

    if (code >= 95) {
        return "Thunderstorm ⛈️";
    }

    return "Unknown";
}


// =====================================================
// STEP 16: UV RISK FUNCTION
// =====================================================

function getUVRisk(uv) {

    if (uv <= 2) {
        return "Low";
    }

    if (uv <= 5) {
        return "Moderate";
    }

    if (uv <= 7) {
        return "High";
    }

    if (uv <= 10) {
        return "Very High";
    }

    return "Extreme";
}


// =====================================================
// STEP 17: AQI STATUS FUNCTION
// =====================================================

function getAQIStatus(value) {

    if (value <= 50) {
        return "Good 😊";
    }

    if (value <= 100) {
        return "Moderate 😐";
    }

    if (value <= 150) {
        return "Unhealthy for Sensitive Groups 😷";
    }

    return "Unhealthy 🚨";
}


// =====================================================
// STEP 18: ECO TIP FUNCTION
// =====================================================

function getEcoTip(temp) {

    if (temp >= 35) {

        return "🥤 It's very hot today. Stay hydrated and avoid unnecessary outdoor travel.";

    }

    if (temp >= 30) {

        return "🌱 It's a warm day. Consider using public transportation and stay hydrated.";

    }

    if (temp >= 20) {

        return "🚶 Nice weather! Consider walking or cycling for short trips.";

    }

    return "🌿 Cool weather today. A great time for outdoor activities!";
}