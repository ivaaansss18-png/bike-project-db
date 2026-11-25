const db = require("../models");
const Customer = db.customers;
const Op = db.Sequelize.Op;

// Создание новой записи (Customer)
exports.create = (req, res) => {
  const record = {
    fullName: req.body.fullName,
    phone: req.body.phone,
    email: req.body.email
  };
  Customer.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Customer."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  Customer.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Customer records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  Customer.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find Customer with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving Customer with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  Customer.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Customer was updated successfully." });
      } else {
        res.send({ message: `Cannot update Customer with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating Customer with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  Customer.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Customer was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete Customer with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete Customer with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Customer.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} Customer records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all Customer records." });
    });
};
