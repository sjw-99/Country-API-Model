// Define connection to db using the Pool class
const { Pool } = require("pg");

// Object that represents the connection to the database
// Pass in a JSON object, uses object destructuring to get variables
// Creates a new instance of the Pool class
const db = new Pool({
  connectionString: process.env.DB_URL,
});

// Export the db connection to be used in other parts of the program
module.exports = db;
