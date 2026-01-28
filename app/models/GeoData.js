import mongoose from "mongoose";
const GeoDataSchema = new mongoose.Schema(
	{
		location: {
			city: { type: String, required: true },
			state: { type: String, required: true }
		},
		weather: {
			main: String,
			description: String,
			temperature: Number,
			humidity: Number
		},
		source: {
			type: String,
			default: "OpenWeatherMap"
		}
	},
	{ timestamps: true }
);
GeoDataSchema.index( // 24hours
	{ createdAt: 1 },
	{ expireAfterSeconds: 86400 }
);
export default mongoose.model("GeoData", GeoDataSchema);
