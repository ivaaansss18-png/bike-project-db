const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  port: dbConfig.port,
  define: {
    underscored: true
  },
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.bikecategories = require("./bikecategory.model.js")(sequelize, Sequelize);
db.bikes = require("./bike.model.js")(sequelize, Sequelize);
db.customers = require("./customer.model.js")(sequelize, Sequelize);
db.tariffs = require("./tariff.model.js")(sequelize, Sequelize);
db.tariffitems = require("./tariffitem.model.js")(sequelize, Sequelize);
db.rentals = require("./rental.model.js")(sequelize, Sequelize);
db.rentalitems = require("./rentalitem.model.js")(sequelize, Sequelize);
// связи между сущностями
require("./references.model.js")(db);
module.exports = db;
