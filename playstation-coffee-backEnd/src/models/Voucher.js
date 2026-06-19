const { DataTypes, Model } = require('sequelize');

module.exports = (sequelize) => {
  class Voucher extends Model {}
  Voucher.init({
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    code: { type: DataTypes.STRING, allowNull: false, unique: true },
    sessionId: { type: DataTypes.INTEGER },
    minutes: { type: DataTypes.INTEGER, allowNull: false },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    status: { type: DataTypes.ENUM('UNUSED', 'ACTIVE', 'USED', 'EXPIRED'), defaultValue: 'UNUSED' }
  }, { sequelize, modelName: 'Voucher' });
  return Voucher;
};
