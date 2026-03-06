
const { DataTypes } = require("sequelize");
const sequelize = require("../database/connection");

const Item = sequelize.define("Item", {
  productId: {
    type: DataTypes.INTEGER
  },
  quantity: {
    type: DataTypes.INTEGER
  },
  price: {
    type: DataTypes.FLOAT
  },
  orderId: {
    type: DataTypes.STRING
  }
});

module.exports = Item;
