module.exports = app => {
  const rental = require("../controllers/rental.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", rental.create);
  // Retrieve all records
  router.get("/", rental.findAll);
  // Custom queries
  router.get("/overdue", rental.findOverdue);
  router.get("/:id/cost", rental.getCost);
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
