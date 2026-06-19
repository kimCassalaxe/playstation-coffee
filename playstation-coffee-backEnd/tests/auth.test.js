const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models/index');

beforeAll(async () => {
  await sequelize.sync({ force: true });
});

afterAll(async () => {
  await sequelize.close();
});

describe('Auth', () => {
  describe('POST /api/auth/register', () => {
    it('deve registrar um novo usuário', async () => {
      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'test@test.com', password: '123456' });

      expect(res.status).toBe(201);
      expect(res.body).toHaveProperty('token');
      expect(res.body.user.email).toBe('test@test.com');
    });

    it('não deve registrar email duplicado', async () => {
      await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'dup@test.com', password: '123456' });

      const res = await request(app)
        .post('/api/auth/register')
        .send({ name: 'Test User', email: 'dup@test.com', password: '123456' });

      expect(res.status).toBe(400);
      expect(res.body.error).toBe('Email já cadastrado');
    });
  });

  describe('POST /api/auth/login', () => {
    it('deve fazer login com credenciais válidas', async () => {
      await request(app)
        .post('/api/auth/register')
        .send({ name: 'Login User', email: 'login@test.com', password: '123456' });

      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'login@test.com', password: '123456' });

      expect(res.status).toBe(200);
      expect(res.body).toHaveProperty('token');
    });

    it('não deve fazer login com senha errada', async () => {
      const res = await request(app)
        .post('/api/auth/login')
        .send({ email: 'login@test.com', password: 'senhaerrada' });

      expect(res.status).toBe(401);
      expect(res.body.error).toBe('Credenciais inválidas');
    });
  });
});
