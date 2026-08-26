async function getWeatherData() {
  const message = document.querySelector(".message-container");
  const body = document.querySelector("body");
  try {
    const userLocation = document.querySelector("#location").value;
    const tempInFahrenheit = document.querySelector("#fahrenheit");
    const tempInCelsius = document.querySelector("#celsius");
    const response = await fetch(
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${userLocation}?key=DB69GQ7GNQNZ2YSBCR54L7ME7`,
    );
    if (!response.ok) {
      message.textContent;
    }
    const data = await response.json();
    const weatherObject = {
      location: data.address,
      weather: data.currentConditions.conditions,
      tempInFahrenheit: data.currentConditions.temp,
      tempInCelsius: ((data.currentConditions.temp - 32) / (9 / 5)).toFixed(0),
    };
    if (tempInFahrenheit.checked) {
      message.textContent = `The Weather in ${weatherObject.location} is ${weatherObject.weather} with Temperatures ${weatherObject.tempInFahrenheit}F.`;
    } else if (tempInCelsius.checked) {
      message.textContent = `The Weather in ${weatherObject.location} is ${weatherObject.weather} with Temperatures ${weatherObject.tempInCelsius}C.`;
    } else {
      message.textContent = `The Weather in ${weatherObject.location} is ${weatherObject.weather}.`;
    }
  } catch {
    message.textContent = "Could not fetch Resource";
  } finally {
    body.append(message);
  }
}

export { getWeatherData };
