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
};
