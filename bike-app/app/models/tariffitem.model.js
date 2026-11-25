module.exports = (sequelize, Sequelize) => {
  const TariffItem = sequelize.define("tariffitem", {
    pricePerHour: {
      type: Sequelize.DECIMAL(6, 2),
      allowNull: false,
      validate: { min: 0.01 }
    }
  }, {
    indexes: [{ unique: true, fields: ["tariff_id", "bike_id"] }]
  });
  return TariffItem;
};
