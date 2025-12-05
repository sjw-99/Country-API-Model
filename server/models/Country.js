// Import the db connection
const db = require("../db/connect");

//Create the country class
class Country {
  // Constructor to build template for JSON object - match to database columns - then append the data for this instance
  constructor({
    country_id,
    name,
    capital,
    population,
    languages,
    fun_fact,
    map_image_url,
  }) {
    // Whatever id that is passed in as a parameter will be given to the object which is created
    this.country_id = country_id;
    this.name = name;
    this.capital = capital;
    this.population = population;
    this.languages = languages;
    this.fun_fact = fun_fact;
    this.map_image_url = map_image_url;
  }

  // Define function that returns all of the countries
  static async getAll() {
    // Write SQL command to select all of the names and capitals from the country table
    const response = await db.query("SELECT name, capital FROM country;");
    // Check if the table is empty - throw an error if it is
    if (response.rows.length === 0) {
      // Throw an error that we will catch later
      throw new Error("No countries available");
    }
    // For each of the countries returned by our SQL, create and return a new instance of country class
    return response.rows.map((c) => new Country(c));
  }

  // Define function that returns a single country
  static async getOneCountryByName(countryName) {
    // Define response as a query that selects the name and capital of the country with the name we are looking for
    // Used a prepared statement to prevent SQL injection
    // Lower to prevent case sensitivity issues, no need to implement this later
    const response = await db.query(
      "SELECT name, capital FROM country WHERE LOWER(name) = LOWER($1);",
      [countryName]
    );
    // Make sure there is only one record being returned
    if (response.rows.length != 1) {
      throw new Error("Unable to find country: " + countryName);
    }
    // Return a new object in the country JSON format using the row returned by SQL query
    return new Country(response.rows[0]);
  }

  // Define function that creates a new country
  static async create(data) {
    // Use object destructuring to assign values to the required inputs
    // Data comes from the JSON body of a HTML POST request
    const { name, capital, population, languages } = data;
    // Try and find a country with the name that has been passed
    const existingCountry = await db.query(
      "SELECT name FROM country WHERE LOWER(name) = LOWER($1);",
      [name]
    );
    // If the country doesn't exist
    if (existingCountry.rows.length === 0) {
      let response = await db.query(
        // Insert the data into a new record in the table and return what has been entered
        "INSERT INTO country (name, capital, population, languages) VALUES ($1, $2, $3, $4) RETURNING *",
        [name, capital, population, languages]
      );
      // Return a new instance of the Country class using the data input by the user
      return new Country(response.rows[0]);
    } else {
      // Throw an error if the country already exists
      throw new Error("A Country with this name already exists.");
    }
  }

  // Define a function that allows the details about a country to be updated
  async update(data) {
    // Use object destructuring to assign values to the required inputs
    // DAta comes from the JSON body of a HTML PATCH request
    const { name, capital, population, languages } = data;
    // Try and find a country with a name that has been passed
    const existingCountry = await db.query(
      // Check that the country exists
      "SELECT name FROM country WHERE LOWER(name) = LOWER($1);",
      [this.name]
    );
    // If the country exists in the db
    if (existingCountry.rows.length === 1) {
      // Update the values for each column with the data sent in the PATCH request
      let response = await db.query(
        "UPDATE country SET (name, capital, population, languages) = ($1, $2, $3, $4) RETURNING *;",
        [name, capital, population, languages]
      );
      // Return the updated version of the country
      return new Country(response.rows[0]);
    } else {
      // If the country can't be found, throw an error
      throw new Error("Unable to find country: " + this.name);
    }
  }

  // Define a function that allows a country to be destroyed
  async destroy() {
    // SQL query that deletes the country with the name that this function has been called on
    let response = await db.query(
      "DELETE FROM country WHERE name = $1 RETURNING *;",
      [this.name]
    );
    // Show the user what has been deleted
    return new Country(response.rows[0]);
  }
}

// Export the Country class
module.exports = Country;
