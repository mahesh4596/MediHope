require('dotenv').config();
var express = require('express');

const donorRouter = require("./routes/donorRouter");
const medicineRouter = require("./routes/medicineRouter");
const needyRoutes = require("./routes/needyRoutes");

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
})
  .catch((err) => {
    console.log(err.message);
});

