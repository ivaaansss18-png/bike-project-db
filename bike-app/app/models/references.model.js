module.exports = (db) => {
  // Категория (1) -> Велосипед (N)
  db.bikecategories.hasMany(db.bikes, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.bikes.belongsTo(db.bikecategories, {
    foreignKey: { name: "categoryId", allowNull: false }
  });
  // Тарифный план (1) -> Велосипед в тарифе (N); Велосипед (1) -> Велосипед в тарифе (N)
  db.tariffs.hasMany(db.tariffitems, { foreignKey: { name: "tariffId", allowNull: false }, onDelete: "RESTRICT" });
  db.tariffitems.belongsTo(db.tariffs, { foreignKey: { name: "tariffId", allowNull: false } });
  db.bikes.hasMany(db.tariffitems, { foreignKey: { name: "bikeId", allowNull: false }, onDelete: "RESTRICT" });
  db.tariffitems.belongsTo(db.bikes, { foreignKey: { name: "bikeId", allowNull: false } });
  // Клиент (1) -> Прокат (N); Тарифный план (1) -> Прокат (N)
  db.customers.hasMany(db.rentals, { foreignKey: { name: "customerId", allowNull: false }, onDelete: "RESTRICT" });
  db.rentals.belongsTo(db.customers, { foreignKey: { name: "customerId", allowNull: false } });
  db.tariffs.hasMany(db.rentals, { foreignKey: { name: "tariffId", allowNull: false }, onDelete: "RESTRICT" });
  db.rentals.belongsTo(db.tariffs, { foreignKey: { name: "tariffId", allowNull: false } });
  // Прокат (1) -> Велосипед в прокате (N); Велосипед (1) -> Велосипед в прокате (N)
  db.rentals.hasMany(db.rentalitems, { foreignKey: { name: "rentalId", allowNull: false }, onDelete: "RESTRICT" });
  db.rentalitems.belongsTo(db.rentals, { foreignKey: { name: "rentalId", allowNull: false } });
  db.bikes.hasMany(db.rentalitems, { foreignKey: { name: "bikeId", allowNull: false }, onDelete: "RESTRICT" });
  db.rentalitems.belongsTo(db.bikes, { foreignKey: { name: "bikeId", allowNull: false } });
};
