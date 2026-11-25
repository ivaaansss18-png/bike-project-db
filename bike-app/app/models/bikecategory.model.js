module.exports = (sequelize, Sequelize) => {
  const BikeCategory = sequelize.define("bikecategory", {
    name: {
      type: Sequelize.STRING(50),
      allowNull: false,
      unique: true
    },
    description: {
      type: Sequelize.STRING(256)
    },
    baseCategory: {
      type: Sequelize.INTEGER
    }
  });
  BikeCategory.belongsTo(BikeCategory, { foreignKey: 'baseCategory' });
  return BikeCategory;
};
