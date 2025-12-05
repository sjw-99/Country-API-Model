// Look for and read .env file
require("dotenv").config();

// Look through file structures and find files in a specific place
const fs = require("fs");

// Import the db connection
const db = require("./connect");

// Go and get the SQL file and convert it into a string
const sql = fs.readFileSync("./server/db/countries.sql").toString();

// Connect to database, run the script from 'countries.sql' file
// When it's finished, break connection and log
// If there's an error, log the error
db.query(sql)
  .then((data) => {
    db.end();
    console.log("Setup Complete");
  })
  .catch((error) => console.log(error));
