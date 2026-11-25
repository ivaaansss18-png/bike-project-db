module.exports = app => {
  const tariffitem = require("../controllers/tariffitem.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", tariffitem.create);
  // Retrieve all records
  router.get("/", tariffitem.findAll);
  // Retrieve a single record with id
  router.get("/:id", tariffitem.findOne);
  // Update a record with id
  router.put("/:id", tariffitem.update);
  // Delete a record with id
  router.delete("/:id", tariffitem.delete);
  // Delete all records
  router.delete("/", tariffitem.deleteAll);
  app.use('/api/tariffitems', router);
};
