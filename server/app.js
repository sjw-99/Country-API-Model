// Import express
const express = require("express");

// Import cors
const cors = require("cors");

// Import logger
const logger = require("./logger");

// Import Router
const countryRouter = require("./routers/countries");

// Create the app that will run
const app = express();

// Get the app to use cors
app.use(cors());

// Get the app to use logger
app.use(logger);

// Allows the app to destructure JSON objects
app.use(express.json());

// Get the app to use the countryRouter at the /countries endpoint
app.use("/countries", countryRouter);

// Export the application
module.exports = app;
