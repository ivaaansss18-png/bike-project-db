module.exports = (sequelize, Sequelize) => {
  const Customer = sequelize.define("customer", {
    fullName: {
      type: Sequelize.STRING(100),
      allowNull: false
    },
    phone: {
      type: Sequelize.STRING(20),
      allowNull: false,
      unique: true
    },
    email: {
      type: Sequelize.STRING(50)
    }
  });
  return Customer;
};
