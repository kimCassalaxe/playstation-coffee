const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize) => {
  class Console extends Model {}
  Console.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.ENUM('PS3', 'PS4', 'PS5'), allowNull: false },
    status: { type: DataTypes.ENUM('AVAILABLE', 'IN_USE', 'MAINTENANCE'), defaultValue: 'AVAILABLE' },
    establishmentId: { type: DataTypes.INTEGER, allowNull: false }
  }, { sequelize, modelName: 'Console' });
  return Console;
};
