const express = require("express");
const obj = require("../Controllers/needyController");

const router = express.Router();

// All routes are now public (no authentication required)
router.post("/save", obj.doSave);
router.post("/update", obj.doUpdate);
router.get("/getall", obj.getAllNeedy);
router.get("/fetch/:email", obj.getNeedyByEmail);
router.post("/aadhaar", obj.extractFromAadhaar);
router.post("/aadhaarback", obj.extractFromAadhaarBack);

module.exports = router;
