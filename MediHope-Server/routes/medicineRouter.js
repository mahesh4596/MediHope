const express = require("express");
const obj = require("../Controllers/medicineController");

const router = express.Router();

// All routes are now public (no authentication required)
router.post("/save", obj.doSave);
router.post("/update", obj.doUpdate);
router.get("/fetch", obj.fetchAll);

module.exports = router;
