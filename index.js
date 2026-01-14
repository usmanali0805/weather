
  const apiKey = "c36e18069c6a4058b6b0f766811f3538";

  const icons = {
    "01d": "assets/clear.png",
    "01n": "assets/clear.png",
    "02d": "assets/cloud.png",
    "02n": "assets/cloud.png",
    "03d": "assets/cloud.png",
    "03n": "assets/cloud.png",
    "04d": "assets/drizzle.png",
    "04n": "assets/drizzle.png",
    "09d": "assets/rain.png",
    "09n": "assets/rain.png",
    "10d": "assets/rain.png",
    "10n": "assets/rain.png",
    "13d": "assets/snow.png",
    "13n": "assets/snow.png",
    "50d": "assets/clear.png",
    "50n": "assets/clear.png"
  };

  function setBackground(icon) {
    const card = document.getElementById("card");
    card.className = "card";

    if (icon.includes("01")) card.classList.add("sunny");
    else if (icon.includes("02") || icon.includes("03")) card.classList.add("cloudy");
    else if (icon.includes("09") || icon.includes("10") || icon.includes("04")) card.classList.add("rainy");
    else if (icon.includes("13")) card.classList.add("snowy")
      else card.classList.add("black");
  }

  async function searchWeather() {
    const city = document.getElementById("cityInput").value;
    if (!city) {
      alert("Enter city name");
      return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const res = await fetch(url);
    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }
    console.log(data.weather[0])

    const iconCode = data.weather[0].icon;
    document.getElementById("weatherIcon").src = icons[iconCode];
    document.getElementById("temp").innerText = Math.floor(data.main.temp) + "°C";
    document.getElementById("city").innerText = data.name;
    document.getElementById("humidity").innerText = data.main.humidity + "%";
    document.getElementById("wind").innerText = data.wind.speed + " km/h";

    setBackground(iconCode);
  }

  // Default city
  searchWeather("London");
