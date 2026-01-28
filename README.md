# Geo Data API – OpenWeatherMap

## Overview

This project is a Node.js REST API that retrieves geospatial weather data using the OpenWeatherMap API and stores it in MongoDB. The application supports both automatic data retrieval with caching and manual data entry. Cached data is reused for up to 24 hours before fresh data is fetched from the API.

## Technologies Used
- Node.js
- Express
- MongoDB / Mongoose
- OpenWeatherMap API

## API Used
**OpenWeatherMap – Current Weather Data**  
https://openweathermap.org/current

The API retrieves weather data based on city and state

## Setup

Install dependencies
```
npm install
```
Create a .env file in the project root
```
PORT=3001
MONGO_URI=mongodb://127.0.0.1:27017/geodataapi
OPENWEATHER_API_KEY=your_api_key_here
```
Start the server
```
npm run dev
```

## Routes

### GET /api/v1/geo-data
Retrieves weather data using a.
- Checks MongoDB for existing data by city and state
- If found within 24hours, returns cached data
- If not found, fetches from OpenWeather, saves to MongoDB, and returns it

Query Parameters:
- city (required)
- state (required)

Example:
GET /api/v1/geo-data?city=Greenville&state=SC


### POST /api/v1/geo-data
Manually saves geospatial weather data to MongoDB.
Body Example:
```
{
	"city": "Greenville",
	"state": "SC",
	"weather": {
		"main": "Clear",
		"description": "clear sky",
		"temperature": 72,
		"humidity": 40
	}
}
```

### GET /api/v1/geo-data/stored
Retrieves all stored geospatial data from MongoDB.


### GET /api/v1/geo-data/stored/:id
Retrieves a specific geospatial data entry by MongoDB ID.



## Error Handling
- Invalid or missing parameters return 400
- API errors return appropriate status codes from OpenWeather
- Database errors return 500