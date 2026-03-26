const fs = require("fs");
const axios = require("axios");
require("dotenv").config();

let ordersData = [];

try {
  const raw = fs.readFileSync("orders.json", "utf-8");
  ordersData = JSON.parse(raw);
} catch (e) {
  console.log("Unable to read orders.json");
  process.exit(1);
}

const API_KEY = process.env.API_KEY;

// function to get weather
async function fetchWeather(city) {
  try {
    const api = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`;
    const response = await axios.get(api);

    return response.data.weather[0].main;
  } catch (err) {
    console.log("Error for city:", city);
    return null;
  }
}

// generating delay message
function createMessage(name, city, weather) {
  return `Hi ${name}, your order for ${city} is delayed due to ${weather}. We appreciate your patience!`;
}

// logic to process orders
async function run() {
  try {
    const updated = await Promise.all(
      ordersData.map(async (item) => {
        const weather = await fetchWeather(item.city);

        console.log(item.city, "->", weather);

        if (!weather) {
          console.log("Skipping:", item.city);
          return item;
        }

        if (
          weather === "Rain" ||
          weather === "Snow" ||
          weather === "Extreme"
        ) {
          item.status = "Delayed";
          item.message = createMessage(
            item.customer,
            item.city,
            weather
          );
        }

        return item;
      })
    );

    fs.writeFileSync("orders.json", JSON.stringify(updated, null, 2));

    console.log("All orders processed!");
  } catch (err) {
    console.log("Something went wrong:", err.message);
  }
}

run();