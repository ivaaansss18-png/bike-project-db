module.exports = (sequelize, Sequelize) => {
  const Rental = sequelize.define("rental", {
    rentalDate: {
      type: Sequelize.DataTypes.DATEONLY,
      allowNull: false
    },
    issueTime: {
      type: Sequelize.TIME,
      allowNull: false
    },
    dueTime: {
      type: Sequelize.TIME,
      allowNull: false
    },
    returnTime: {
      type: Sequelize.TIME
    }
  }, {
    validate: {
      dueAfterIssue() {
        if (this.dueTime <= this.issueTime) {
          throw new Error("dueTime must be later than issueTime");
        }
      }
    }
  });
  return Rental;
};
