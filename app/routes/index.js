import express from "express";
import geoDataRouter from "./geoDataRouter.js";
import { queryString } from "../middleware/queryString.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    message: `${req.method} - Request made`,
    success: true,
  });
});


router.use("/geo-data", geoDataRouter);
export default router;