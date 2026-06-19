const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models/index');

let token;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  const res = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Owner', email: 'owner@test.com', password: '123456' });

  token = res.body.token;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Establishments', () => {
  describe('POST /api/establishments', () => {
    it('deve criar um estabelecimento', async () => {
      const res = await request(app)
        .post('/api/establishments')
        .set('Authorization', `Bearer ${token}`)
        .send({ name: 'Café PS', address: 'Rua A, 1', phone: '923000000' });

      expect(res.status).toBe(201);
      expect(res.body.name).toBe('Café PS');
    });

    it('não deve criar sem token', async () => {
      const res = await request(app)
        .post('/api/establishments')
        .send({ name: 'Café PS' });

      expect(res.status).toBe(401);
    });
  });

  describe('GET /api/establishments', () => {
    it('deve listar estabelecimentos do usuário', async () => {
      const res = await request(app)
        .get('/api/establishments')
        .set('Authorization', `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });
});
