
const { DataTypes } = require("sequelize");
const sequelize = require("../database/connection");

const Order = sequelize.define("Order", {
  orderId: {
    type: DataTypes.STRING,
    primaryKey: true
  },
  value: {
    type: DataTypes.FLOAT
  },
  creationDate: {
    type: DataTypes.DATE
  }
});

module.exports = Order;
