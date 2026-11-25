module.exports = app => {
  const rental = require("../controllers/rental.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", rental.create);
  // Retrieve all records
  router.get("/", rental.findAll);
  // Retrieve a single record with id
  router.get("/:id", rental.findOne);
  // Update a record with id
  router.put("/:id", rental.update);
  // Delete a record with id
  router.delete("/:id", rental.delete);
  // Delete all records
  router.delete("/", rental.deleteAll);
  app.use('/api/rentals', router);
};
