const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize) => {
  class Establishment extends Model {}
  Establishment.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.STRING },
    phone: { type: DataTypes.STRING },
    ownerId: { type: DataTypes.INTEGER, allowNull: false }
  }, { sequelize, modelName: 'Establishment' });
  return Establishment;
};
