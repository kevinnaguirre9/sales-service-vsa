'use strict';

const { sequelize } = require("../../config/db-connection");
const { Model, DataTypes, Sequelize } = require("sequelize");


class Product extends Model {
  /**
   * Helper method for defining associations.
   * This method is not a part of Sequelize lifecycle.
   * The `models/index` file will call this method automatically.
   */
  static associate(models) {
    // define association here
  }
}


Product.init({
  productId: DataTypes.STRING,
  price: DataTypes.DOUBLE,
  forSale: DataTypes.BOOLEAN
}, {
  sequelize,
  modelName: 'Product',
});

module.exports = Product;