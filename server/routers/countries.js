// Import router functionality from express
const { Router } = require("express");

// Import the controller
const countryController = require("../controllers/countries");

// Define our router
const countryRouter = Router();

// Create a router for GET request made at the home endpoint
countryRouter.get("/", countryController.index);

// Create a router for GET request made at an endpoint with a specific country's name
countryRouter.get("/:name", countryController.show);

// Create a router for POST request made at the home endpoint
countryRouter.post("/", countryController.create);

// Create a router for a DELETE request made at an endpoint with a specific country's name
countryRouter.delete("/:name", countryController.destroy);

// Create a router for a PATCH request made at an endpoint with a specific country's name
countryRouter.patch("/:name", countryController.update);

// Export the router
module.exports = countryRouter;
