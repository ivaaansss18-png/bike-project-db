const db = require("../models");
const Rental = db.rentals;
const Op = db.Sequelize.Op;

// Создание новой записи (Rental)
exports.create = (req, res) => {
  const record = {
    rentalDate: req.body.rentalDate,
    issueTime: req.body.issueTime,
    dueTime: req.body.dueTime,
    returnTime: req.body.returnTime,
    customerId: req.body.customerId,
    tariffId: req.body.tariffId
  };
  Rental.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Rental."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  Rental.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Rental records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  Rental.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find Rental with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving Rental with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  Rental.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Rental was updated successfully." });
      } else {
        res.send({ message: `Cannot update Rental with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating Rental with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  Rental.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Rental was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete Rental with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete Rental with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Rental.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} Rental records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all Rental records." });
    });
};
