const API_KEY = "YOUR_API_KEY"; // Replace with your OpenWeatherMap API key
const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const weatherCard = document.getElementById("weatherCard");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("errorMsg");
const app = document.getElementById("app");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();

  if (!city) {
    showError("Please enter a city name.");
    return;
  }

  showLoading(true);
  resetUI();

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    showWeather(data);
  } catch (err) {
    showError(err.message);
  } finally {
    showLoading(false);
  }
});

function showWeather(data) {
  const { name, main, weather, wind, sys } = data;
  document.getElementById("cityName").textContent = name;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
  document.getElementById("temperature").textContent = `${Math.round(main.temp)}°C`;
  document.getElementById("condition").textContent = weather[0].main;
  document.getElementById("description").textContent = weather[0].description;
  document.getElementById("humidity").textContent = `💧 Humidity: ${main.humidity}%`;
  document.getElementById("wind").textContent = `🌬 Wind: ${wind.speed} m/s`;
  document.getElementById("sunrise").textContent = `🌅 Sunrise: ${formatTime(sys.sunrise)}`;
  document.getElementById("sunset").textContent = `🌇 Sunset: ${formatTime(sys.sunset)}`;

  app.className = `app ${weather[0].main.toLowerCase()}`;
  weatherCard.classList.remove("hidden");
}

function formatTime(timestamp) {
  return new Date(timestamp * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.remove("hidden");
}

function showLoading(isLoading) {
  loader.classList.toggle("hidden", !isLoading);
}

function resetUI() {
  errorMsg.classList.add("hidden");
  weatherCard.classList.add("hidden");
}
