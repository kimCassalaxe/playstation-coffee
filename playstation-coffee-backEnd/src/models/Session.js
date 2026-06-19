const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize) => {
  class Session extends Model {}
  Session.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    consoleId: { type: DataTypes.INTEGER, allowNull: false },
    customerName: { type: DataTypes.STRING },
    startTime: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    endTime: { type: DataTypes.DATE },
    durationMin: { type: DataTypes.INTEGER },
    amountPaid: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    status: { type: DataTypes.ENUM('ACTIVE', 'FINISHED', 'CANCELLED'), defaultValue: 'ACTIVE' }
  }, { sequelize, modelName: 'Session' });
  return Session;
};
