const db = require("../models");
const TariffItem = db.tariffitems;
const Op = db.Sequelize.Op;

// Создание новой записи (TariffItem)
exports.create = (req, res) => {
  const record = {
    pricePerHour: req.body.pricePerHour,
    tariffId: req.body.tariffId,
    bikeId: req.body.bikeId
  };
  TariffItem.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the TariffItem."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  TariffItem.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving TariffItem records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  TariffItem.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find TariffItem with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving TariffItem with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  TariffItem.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "TariffItem was updated successfully." });
      } else {
        res.send({ message: `Cannot update TariffItem with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating TariffItem with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  TariffItem.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "TariffItem was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete TariffItem with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete TariffItem with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  TariffItem.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} TariffItem records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all TariffItem records." });
    });
};
