const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'mysql',
  logging: false
});

const User = require('./User')(sequelize);
const Establishment = require('./Establishment')(sequelize);
const Console = require('./Console')(sequelize);
const Session = require('./Session')(sequelize);
const Voucher = require('./Voucher')(sequelize);

User.hasMany(Establishment, { foreignKey: 'ownerId' });
Establishment.belongsTo(User, { foreignKey: 'ownerId' });

Establishment.hasMany(Console, { foreignKey: 'establishmentId' });
Console.belongsTo(Establishment, { foreignKey: 'establishmentId' });

Console.hasMany(Session, { foreignKey: 'consoleId' });
Session.belongsTo(Console, { foreignKey: 'consoleId' });

Session.hasOne(Voucher, { foreignKey: 'sessionId' });
Voucher.belongsTo(Session, { foreignKey: 'sessionId' });

sequelize.sync({ alter: true })
  .then(() => console.log('Banco de dados sincronizado!'))
  .catch(err => console.error('Erro ao sincronizar banco:', err));

module.exports = { sequelize, User, Establishment, Console, Session, Voucher };
