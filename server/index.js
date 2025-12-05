// Imports the environment variables
require("dotenv").config();

// Import the app
const app = require("./app");

// Import the PORT number from .env
const port = process.env.PORT;

// Check if there is a connection on port, log a message if there is
app.listen(port, () => {
  console.log(`Server listening on port: ${port}`);
});
