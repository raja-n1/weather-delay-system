# Weather Delay System

Node.js based automation system for checking weather conditions using OpenWeatherMap API and updating delivery delays

## Features
- Fetches weather using OpenWeatherMap API
- Uses parallel API calls (Promise.all)
- Marks orders as delayed for bad weather
- Handles invalid cities without crashing

## How to Run

1. Install dependencies:
   npm install

2. Add your API key in .env file

3. Run the script:
   node index.js

## Output
- Updates orders.json file with new status
- Adds delay message if needed