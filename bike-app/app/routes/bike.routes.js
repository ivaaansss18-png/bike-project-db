module.exports = app => {
  const bike = require("../controllers/bike.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", bike.create);
  // Retrieve all records
  router.get("/", bike.findAll);
  // Custom queries
  router.get("/byproducer", bike.findByProducer);
  router.get("/categorytree/:id", bike.findByCategoryTree);
  router.get("/:id/categoryname", bike.getCategoryName);
  router.get("/:id/category", bike.getCategory);
  // Retrieve a single record with id
  router.get("/:id", bike.findOne);
  // Update a record with id
  router.put("/:id", bike.update);
  // Delete a record with id
  router.delete("/:id", bike.delete);
  // Delete all records
  router.delete("/", bike.deleteAll);
  app.use('/api/bikes', router);
};
