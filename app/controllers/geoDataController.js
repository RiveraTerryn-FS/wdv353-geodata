import fetch from "node-fetch";
import GeoData from "../models/GeoData.js";

const OPEN_WEATHER_URL = "https://api.openweathermap.org/data/2.5/weather";

/**
 * GET geo data
 */
export const getGeoData = async (req, res) => {
	const { city, state } = req.query;
	if (!city || !state) {
		return res.status(400).json({
			error: "City and state are required"
		});
	}
	try {
		/* Check MongoDB cache */
		const cached = await GeoData.findOne({
			"location.city": city,
			"location.state": state
		});
		if (cached) {
			return res.status(200).json({
				source: "cache",
				data: cached
			});
		}
		/* Fetch from OpenWeather */
		const response = await fetch(
			`${OPEN_WEATHER_URL}?q=${city},${state},US&units=imperial&appid=${process.env.OPENWEATHER_API_KEY}`
		);
		if (!response.ok) {
			const errorData = await response.json();
			return res.status(response.status).json({
				error: errorData.message
			});
		}
		const weatherData = await response.json();
		/* Save data to db */
		const saved = await GeoData.create({
			location: { city, state },
			weather: {
				main: weatherData.weather[0].main,
				description: weatherData.weather[0].description,
				temperature: weatherData.main.temp,
				humidity: weatherData.main.humidity
			}
		});
		res.status(200).json({
			source: "api",
			data: saved
		});
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
/**
 * POST geo data manually
 */
export const createGeoData = async (req, res) => {
	const { city, state, weather } = req.body;
	if (!city || !state || !weather) {
		return res.status(400).json({
			error: "City, state, and weather data are required"
		});
	}
	try {
		const saved = await GeoData.create({
			location: { city, state },
			weather
		});
		res.status(201).json({
			message: "Geo data saved",
			id: saved._id,
			data: saved
		});
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
/**
 * GET all stored geo data
 */
export const getStoredGeoData = async (req, res) => {
	try {
		const data = await GeoData.find();
		res.status(200).json(data);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};
/**
 * GET geo data by ID
 */
export const getGeoDataById = async (req, res) => {
	try {
		const data = await GeoData.findById(req.params.id);

		if (!data) {
			return res.status(404).json({
				error: "Geo data not found"
			});
		}
		res.status(200).json(data);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};