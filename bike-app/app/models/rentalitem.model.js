module.exports = (sequelize, Sequelize) => {
  const RentalItem = sequelize.define("rentalitem", {
    hours: {
      type: Sequelize.INTEGER,
      allowNull: false,
      validate: { min: 1 }
    }
  }, {
    indexes: [{ unique: true, fields: ["rental_id", "bike_id"] }]
  });
  return RentalItem;
};
