module.exports = (sequelize, Sequelize) => {
  const Bike = sequelize.define("bike", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    article: {
      type: Sequelize.STRING(40),
      allowNull: false,
      unique: true
    },
    wheelSize: {
      type: Sequelize.INTEGER
    },
    producer: {
      type: Sequelize.STRING(50),
      allowNull: false
    },
    description: {
      type: Sequelize.STRING(256)
    }
  });
  return Bike;
};
