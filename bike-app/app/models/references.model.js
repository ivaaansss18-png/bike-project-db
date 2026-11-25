module.exports = (db) => {
  // Категория (1) -> Велосипед (N)
  db.bikecategories.hasMany(db.bikes, {
    foreignKey: { name: "categoryId", allowNull: false },
    onDelete: "RESTRICT"
  });
  db.bikes.belongsTo(db.bikecategories, {
    foreignKey: { name: "categoryId", allowNull: false }
  });
};
