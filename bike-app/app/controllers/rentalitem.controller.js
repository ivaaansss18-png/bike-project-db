const db = require("../models");
const RentalItem = db.rentalitems;
const Op = db.Sequelize.Op;

// Создание новой записи (RentalItem)
exports.create = (req, res) => {
  const record = {
    hours: req.body.hours,
    rentalId: req.body.rentalId,
    bikeId: req.body.bikeId
  };
  RentalItem.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the RentalItem."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  RentalItem.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving RentalItem records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  RentalItem.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find RentalItem with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving RentalItem with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  RentalItem.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "RentalItem was updated successfully." });
      } else {
        res.send({ message: `Cannot update RentalItem with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating RentalItem with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  RentalItem.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "RentalItem was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete RentalItem with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete RentalItem with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  RentalItem.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} RentalItem records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all RentalItem records." });
    });
};
