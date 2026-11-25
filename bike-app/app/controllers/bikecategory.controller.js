const db = require("../models");
const BikeCategory = db.bikecategories;
const Op = db.Sequelize.Op;

// Создание новой записи (BikeCategory)
exports.create = (req, res) => {
  const record = {
    name: req.body.name,
    description: req.body.description,
    baseCategory: req.body.baseCategory
  };
  BikeCategory.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the BikeCategory."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  BikeCategory.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving BikeCategory records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  BikeCategory.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find BikeCategory with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving BikeCategory with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  BikeCategory.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "BikeCategory was updated successfully." });
      } else {
        res.send({ message: `Cannot update BikeCategory with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating BikeCategory with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  BikeCategory.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "BikeCategory was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete BikeCategory with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete BikeCategory with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  BikeCategory.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} BikeCategory records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all BikeCategory records." });
    });
};
