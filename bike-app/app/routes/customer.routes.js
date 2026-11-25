module.exports = app => {
  const customer = require("../controllers/customer.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", customer.create);
  // Retrieve all records
  router.get("/", customer.findAll);
  // Retrieve a single record with id
  router.get("/:id", customer.findOne);
  // Update a record with id
  router.put("/:id", customer.update);
  // Delete a record with id
  router.delete("/:id", customer.delete);
  // Delete all records
  router.delete("/", customer.deleteAll);
  app.use('/api/customers', router);
};
