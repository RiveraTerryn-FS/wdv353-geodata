import express from "express";
import {
	getGeoData,
	createGeoData,
	getStoredGeoData,
	getGeoDataById
} from "../controllers/geoDataController.js";

const router = express.Router();

router.get("/", getGeoData);
router.post("/", createGeoData);
router.get("/stored", getStoredGeoData);
router.get("/stored/:id", getGeoDataById);

export default router;
