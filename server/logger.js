// Define logger function (middleware) as needing request and response
// Next functionality means you chain to the next part of the process
const logger = (req, res, next) => {
  // Log the HTTP command that was used
  // Log the URL it was aiming for
  console.log(req.method, req.originalUrl);
  next();
};

// Export the logger
module.exports = logger;
