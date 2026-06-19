const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

//rotas
const authRoutes = require('./routes/auth.routes');
const establishmentRoutes = require('./routes/establishment.routes');
const consoleRoutes = require('./routes/console.routes');
const sessionRoutes = require('./routes/session.routes');
const voucherRoutes = require('./routes/voucher.routes');
const reportRoutes = require('./routes/report.routes');

app.use('/api/auth', authRoutes);
app.use('/api/establishments', establishmentRoutes);
app.use('/api/consoles', consoleRoutes);
app.use('/api/sessions', sessionRoutes);
app.use('/api/vouchers', voucherRoutes);
app.use('/api/reports', reportRoutes);
app.get('/api/', (req, res) => {
  res.send('Playstation Cafe API rodando!!!');
});

module.exports = app;
