const cityAQI = {
    "delhi": 354,
    "mumbai": 156,
    "chandigarh": 276,
    "kolkata": 213,
    "bangalore": 164,
    "pune": 154,
    "hyderabad": 97
};

function getAQI() {
    // input ko lowercase bana diya
    const city = document.getElementById('city').value.trim().toLowerCase();

    if (!city) {
        alert("Please enter a city name");
        return;
    }

    const aqi = cityAQI[city];

    const resultDiv = document.getElementById('result');
    const cityName = document.getElementById('cityName');
    const aqiValue = document.getElementById('aqiValue');
    const aqiCategory = document.getElementById('aqiCategory');

    if (aqi !== undefined) {
        cityName.innerText = city.toUpperCase();
        aqiValue.innerText = `AQI: ${aqi}`;

        const category = getCategory(aqi);
        aqiCategory.innerText = category.text;

        resultDiv.className = '';
        resultDiv.classList.add(category.className);
        resultDiv.style.display = 'block';
    } else {
        alert("City not available in static data!");
        resultDiv.style.display = 'none';
    }
}

function getCategory(aqi) {
    if (aqi <= 50) {
        return { text: "Good 😊", className: "good" };
    } else if (aqi <= 100) {
        return { text: "Satisfactory 🙂", className: "fair" };
    } else if (aqi <= 200) {
        return { text: "Moderate 😐", className: "moderate" };
    } else if (aqi <= 300) {
        return { text: "Poor 😷", className: "poor" };
    } else {
        return { text: "Very Poor 🤢", className: "very-poor" };
    }
}
