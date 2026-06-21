const express = require("express");
const donorController = require("../Controllers/donorController");

const donorRouter = express.Router();

donorRouter.get("/", (req, res) => {
  res.send("Donor API is working ✅");
});

// All routes are now public (no authentication required)
donorRouter.post("/signup", donorController.doSignupPost);
donorRouter.post("/save", donorController.doSignupPost); // Alternative endpoint for frontend compatibility
donorRouter.get("/fetch", donorController.fetchAll); // Fetch all donors
donorRouter.get("/fetch/:email", donorController.getDonorByEmail);
donorRouter.post("/update", donorController.doUpdatePost);

module.exports = donorRouter;
