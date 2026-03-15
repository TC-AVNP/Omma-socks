import { Router } from "express";
import { SHIPPING_ZONES, getShippingZone, DELIVERABLE_COUNTRIES } from "../config/shipping-rates.js";

const router = Router();

router.get("/rates", (req, res) => {
  res.json(SHIPPING_ZONES);
});

router.get("/calculate", (req, res) => {
  const { country } = req.query;
  if (!country) {
    return res.status(400).json({ error: "Land ist erforderlich" });
  }
  const result = getShippingZone(country.toUpperCase());
  res.json(result);
});

router.get("/countries", (req, res) => {
  res.json(DELIVERABLE_COUNTRIES);
});

export default router;
