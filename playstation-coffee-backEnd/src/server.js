process.on('uncaughtException', (err) => {
  console.error('❌ Erro Não Capturado:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Rejeição Não Tratada em:', promise, 'razão:', reason);
});


require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log('Registrando rotas de autenticação');
  console.log(`Servidor rodando na porta ${PORT}!!!`);
});
