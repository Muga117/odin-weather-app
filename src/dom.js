import { getWeatherData } from "./getWeatherData.js";

export const dom = () => {
  const submitBtn = document.querySelector("button");
  submitBtn.addEventListener("click", () => {
    getWeatherData();
  });
};
