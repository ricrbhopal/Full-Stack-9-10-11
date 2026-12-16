const API_KEY = "1cefe43006e662107c8d0454bde6852c";

async function GetWeather() {
  const city = document.getElementById("city").value.trim();

  const Location = await getGeoLocation(city);

  console.log(Location);

  const API_URL = `https://api.openweathermap.org/data/2.5/weather?lat=${Location.lat}&lon=${Location.lon}&appid=${API_KEY}`;

  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    document.getElementById("temp").innerText = `${data.main.temp - 273.14}℃`;
    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/payload/api/media/file/${data.weather[0].icon}.png`;
  } catch (error) {
    console.log(error.message);
  }
}

async function getGeoLocation(city) {
  const API_URL = `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${API_KEY}`;

  try {
    const res = await fetch(API_URL);

    const data = await res.json();

    const lat = data[0].lat;
    const lon = data[0].lon;

    return { lat, lon };
  } catch (e) {
    console.log(e.message);
  }
}
