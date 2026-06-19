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

describe('Vouchers', () => {
  it('deve gerar um voucher', async () => {
    const res = await request(app)
      .post('/api/vouchers/generate')
      .set('Authorization', `Bearer ${token}`)
      .send({ minutes: 60, price: 500 });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('code');
    expect(res.body.status).toBe('UNUSED');
  });

  it('deve validar um voucher existente', async () => {
    const genRes = await request(app)
      .post('/api/vouchers/generate')
      .set('Authorization', `Bearer ${token}`)
      .send({ minutes: 30, price: 250 });

    const res = await request(app)
      .get(`/api/vouchers/validate/${genRes.body.code}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.code).toBe(genRes.body.code);
  });

  it('deve rejeitar voucher inválido', async () => {
    const res = await request(app)
      .get('/api/vouchers/validate/INVALIDO')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(404);
  });
});
