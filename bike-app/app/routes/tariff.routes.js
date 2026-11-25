module.exports = app => {
  const tariff = require("../controllers/tariff.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", tariff.create);
  // Retrieve all records
  router.get("/", tariff.findAll);
  // Custom queries
  router.get("/:id/price/:bikeId", tariff.getPrice);
  // Retrieve a single record with id
  router.get("/:id", tariff.findOne);
  // Update a record with id
  router.put("/:id", tariff.update);
  // Delete a record with id
  router.delete("/:id", tariff.delete);
  // Delete all records
  router.delete("/", tariff.deleteAll);
  app.use('/api/tariffs', router);
};
