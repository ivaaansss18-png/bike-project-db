module.exports = app => {
  const rentalitem = require("../controllers/rentalitem.controller.js");
  var router = require("express").Router();
  // Create a new record
  router.post("/", rentalitem.create);
  // Retrieve all records
  router.get("/", rentalitem.findAll);
  // Retrieve a single record with id
  router.get("/:id", rentalitem.findOne);
  // Update a record with id
  router.put("/:id", rentalitem.update);
  // Delete a record with id
  router.delete("/:id", rentalitem.delete);
  // Delete all records
  router.delete("/", rentalitem.deleteAll);
  app.use('/api/rentalitems', router);
};
