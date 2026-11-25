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

const { QueryTypes } = db.Sequelize;

// 6. Стоимость проката: сумма (часы x цена часа по тарифу проката)
exports.getCost = (req, res) => {
  db.sequelize.query(`
    SELECT r.id AS rental_id, SUM(ri.hours * ti.price_per_hour) AS cost
    FROM rentals r
    JOIN rentalitems ri ON ri.rental_id = r.id
    JOIN tariffitems ti ON ti.tariff_id = r.tariff_id AND ti.bike_id = ri.bike_id
    WHERE r.id = :id
    GROUP BY r.id`, {
    replacements: { id: req.params.id },
    type: QueryTypes.SELECT
  })
    .then(result => {
      if (result.length) {
        res.send({ rentalId: result[0].rental_id, cost: result[0].cost });
      } else {
        res.status(404).send({ message: "Rental not found or has no bikes" });
      }
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// 7. Просроченные прокаты: фактический возврат позже времени по договору
exports.findOverdue = (req, res) => {
  db.sequelize.query(`
    SELECT r.*
    FROM rentals r
    WHERE r.return_time IS NOT NULL AND r.return_time > r.due_time
    ORDER BY r.id`, {
    model: db.rentals,
    mapToModel: true,
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};
