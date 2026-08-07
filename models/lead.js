'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Lead extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Lead.init({
    lead_code: DataTypes.STRING,
    customer_id: DataTypes.INTEGER,
    source: DataTypes.STRING,
    status: DataTypes.STRING,
    assigned_to: DataTypes.INTEGER,
    remarks: DataTypes.TEXT
  }, {
    sequelize,
    modelName: 'Lead',
  });
  return Lead;
};