// Import the Country class
const Country = require("../models/Country");

// Define the index function that will grab all countries
async function index(req, res) {
  try {
    // Call the method on the Country class
    const countries = await Country.getAll();
    // Give a status code and convert the response into JSON
    res.status(200).json(countries);
  } catch (err) {
    // If there is an error, send back the error code and a JSON format error message
    res.status(500).json({ error: err.message });
  }
}

// Define the show function that grabs a single country
async function show(req, res) {
  try {
    // Create local variable that pulls the name of the country out of the request
    let name = req.params.name;
    // Calls the getOneByCountry function on the name requested
    const country = await Country.getOneCountryByName(name);
    // Sends a response with a status code and the country in JSON
    res.status(200).json(country);
  } catch (err) {
    // Sends an error message if the country can't be found
    res.status(404).json({ error: err.message });
  }
}

// Define the create function that creates a new country
async function create(req, res) {
  try {
    // Get the data from the JSON body of the POST request
    const data = req.body;
    // Create a new country using this data
    const newCountry = await Country.create(data);
    // Send the status code along with a JSON object of the new country
    res.status(201).json(newCountry);
  } catch (err) {
    // Send an error message if the country cant be found
    res.status(400).json({ error: err.message });
  }
}

async function update(req, res) {
  try {
    // Get the name of the country to be updated from the request parameters
    const name = req.params.name;
    // Get the data to update the country with from the request body
    const data = req.body;
    // Fetch the country from the db using its name
    const country = await Country.getOneCountryByName(name);
    // Update the country
    const updatedCountry = await country.update(data);
    // Return a success code along with the updated country as a JSON object
    res.status(200).json(updatedCountry);
  } catch (err) {
    // Send an error message if the country cant be found
    res.status(404).json({ error: err.message });
  }
}

// Define the destroy function to delete a country
async function destroy(req, res) {
  try {
    // Extract the name of the country from the HTTP request
    const name = req.params.name;
    // Find the country in the class using its name
    const country = await Country.getOneCountryByName(name);
    // Call the destroy function on that country
    const result = await country.destroy();
    // Show that the country can no longer be found and then end
    res.status(404).end();
  } catch (err) {
    // Send an error message if the destroy function doesn't work
    res.status(404).json({ error: err.message });
  }
}

// Export controller functions
module.exports = {
  index,
  show,
  create,
  destroy,
  update,
};
