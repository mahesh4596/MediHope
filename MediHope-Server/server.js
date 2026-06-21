require('dotenv').config();
var express = require('express');
const cron = require('node-cron');

const donorRouter = require("./routes/donorRouter");
const medicineRouter = require("./routes/medicineRouter");
const needyRoutes = require("./routes/needyRoutes");
const { deleteExpiredMedicines } = require("./Controllers/medicineController");

var fileuploader=require("express-fileupload");

var mongoose = require('mongoose');

const cors = require('cors');

var app = express();

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(fileuploader()); 

app.use(cors());

// Use PORT environment variable for Render deployment, fallback to 2024 for local development
const PORT = process.env.PORT || 2024;

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});

app.get("/", (req, res) => {
    res.send("Server is running successfully ✅");
});

app.use("/donor", donorRouter);
app.use("/medicine", medicineRouter);
app.use("/needy", needyRoutes);


let mondodbAtlasUrl = process.env.mongo_url
mongoose.connect(mondodbAtlasUrl)
  .then(() => {
    console.log("Connected to MongoDB Atlas successfully");

    // ✅ Run once immediately on startup to clean any existing expired medicines
    deleteExpiredMedicines();

    // ✅ Schedule daily cleanup at midnight (00:00) every day
    // Cron format: second minute hour day month weekday
    cron.schedule('0 0 * * *', () => {
      console.log('⏰ Running midnight cron: checking for expired medicines...');
      deleteExpiredMedicines();
    }, {
      timezone: "Asia/Kolkata" // Indian Standard Time
    });

    console.log('🕐 Expired medicine auto-cleanup scheduled (daily at midnight IST)');
})
  .catch((err) => {
    console.log(err.message);
});
