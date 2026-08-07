'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class LeadFollowUp extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  LeadFollowUp.init({
    lead_id: DataTypes.INTEGER,
    follow_up_date: DataTypes.DATE,
    next_follow_up: DataTypes.DATE,
    remarks: DataTypes.TEXT,
    status: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'LeadFollowUp',
  });
  return LeadFollowUp;
};