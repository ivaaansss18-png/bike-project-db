module.exports = (sequelize, Sequelize) => {
  const Tariff = sequelize.define("tariff", {
    category: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    tariffDate: {
      type: Sequelize.DataTypes.DATE,
      allowNull: false
    }
  });
  return Tariff;
};
