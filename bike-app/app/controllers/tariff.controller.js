const db = require("../models");
const Tariff = db.tariffs;
const Op = db.Sequelize.Op;

// Создание новой записи (Tariff)
exports.create = (req, res) => {
  const record = {
    category: req.body.category,
    tariffDate: req.body.tariffDate
  };
  Tariff.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Tariff."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  Tariff.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Tariff records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  Tariff.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find Tariff with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving Tariff with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  Tariff.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Tariff was updated successfully." });
      } else {
        res.send({ message: `Cannot update Tariff with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating Tariff with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  Tariff.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Tariff was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete Tariff with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete Tariff with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Tariff.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} Tariff records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all Tariff records." });
    });
};
