const db = require("../models");
const Bike = db.bikes;
const Op = db.Sequelize.Op;

// Создание новой записи (Bike)
exports.create = (req, res) => {
  const record = {
    name: req.body.name,
    article: req.body.article,
    wheelSize: req.body.wheelSize,
    producer: req.body.producer,
    description: req.body.description,
    categoryId: req.body.categoryId
  };
  Bike.create(record)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Bike."
      });
    });
};

// Получение всех записей
exports.findAll = (req, res) => {
  Bike.findAll()
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Bike records."
      });
    });
};

// Получение одной записи по идентификатору
exports.findOne = (req, res) => {
  const id = req.params.id;
  Bike.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({ message: `Cannot find Bike with id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: "Error retrieving Bike with id=" + id });
    });
};

// Обновление записи по идентификатору
exports.update = (req, res) => {
  const id = req.params.id;
  Bike.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Bike was updated successfully." });
      } else {
        res.send({ message: `Cannot update Bike with id=${id}. Maybe it was not found or req.body is empty!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Error updating Bike with id=" + id });
    });
};

// Удаление записи по идентификатору
exports.delete = (req, res) => {
  const id = req.params.id;
  Bike.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Bike was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete Bike with id=${id}. Maybe it was not found!` });
      }
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Could not delete Bike with id=" + id });
    });
};

// Удаление всех записей (использовать с осторожностью)
exports.deleteAll = (req, res) => {
  Bike.destroy({ where: {}, truncate: false })
    .then(nums => {
      res.send({ message: `${nums} Bike records were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while removing all Bike records." });
    });
};

const { QueryTypes } = db.Sequelize;

// 1. Название категории велосипеда с заданным идентификатором (строка-подстановка)
exports.getCategoryName = (req, res) => {
  const id = req.params.id;
  db.sequelize.query(`SELECT bc.name FROM bikecategories bc LEFT JOIN bikes b ON bc.id = b.category_id WHERE b.id = ${parseInt(id, 10)}`, {
    type: QueryTypes.SELECT
  })
    .then(result => {
      res.send({ name: `${result[0] ? result[0].name : 'NO_NAME_ERROR'}` });
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while getting category name." });
    });
};

// 2. Вся запись о категории велосипеда (параметры замещения, mapToModel)
exports.getCategory = (req, res) => {
  const id = req.params.id;
  db.sequelize.query("SELECT bc.* FROM bikecategories bc LEFT JOIN bikes b ON bc.id = b.category_id WHERE b.id = :id", {
    replacements: { id: id },
    model: db.bikecategories,
    mapToModel: true,
    type: QueryTypes.SELECT
  })
    .then(result => {
      res.send(result[0]);
    })
    .catch(err => {
      res.status(500).send({ message: err.message || "Some error occurred while getting category." });
    });
};

// 3. Велосипеды заданного производителя, не дороже заданной цены (именованные параметры, mapToModel)
exports.findByProducer = (req, res) => {
  const producer = req.query.producer;
  db.sequelize.query("SELECT * FROM bikes WHERE producer = :producer ORDER BY name", {
    replacements: { producer: producer },
    model: db.bikes,
    mapToModel: true,
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};

// 4. Все велосипеды категории и всех её подкатегорий (рекурсивный запрос)
exports.findByCategoryTree = (req, res) => {
  db.sequelize.query(`
    WITH RECURSIVE tree AS (
      SELECT id FROM bikecategories WHERE id = :id
      UNION ALL
      SELECT c.id FROM bikecategories c JOIN tree t ON c.base_category = t.id
    )
    SELECT b.* FROM bikes b WHERE b.category_id IN (SELECT id FROM tree) ORDER BY b.id`, {
    replacements: { id: req.params.id },
    model: db.bikes,
    mapToModel: true,
    type: QueryTypes.SELECT
  })
    .then(result => res.send(result))
    .catch(err => res.status(500).send({ message: err.message }));
};
