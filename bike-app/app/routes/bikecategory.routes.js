module.exports = app => {
  const bikecategory = require("../controllers/bikecategory.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", bikecategory.create);
  // Retrieve all records
  router.get("/", bikecategory.findAll);
  // Retrieve a single record with id
  router.get("/:id", bikecategory.findOne);
  // Update a record with id
  router.put("/:id", bikecategory.update);
  // Delete a record with id
  router.delete("/:id", bikecategory.delete);
  // Delete all records
  router.delete("/", bikecategory.deleteAll);
  app.use('/api/bikecategories', router);
};
