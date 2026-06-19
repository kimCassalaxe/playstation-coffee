const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/models/index');

let token;
let consoleId;

beforeAll(async () => {
  await sequelize.sync({ force: true });

  const authRes = await request(app)
    .post('/api/auth/register')
    .send({ name: 'Owner', email: 'owner@test.com', password: '123456' });
  token = authRes.body.token;

  const estRes = await request(app)
    .post('/api/establishments')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'Café PS', address: 'Rua A', phone: '923000000' });

  const consoleRes = await request(app)
    .post('/api/consoles')
    .set('Authorization', `Bearer ${token}`)
    .send({ name: 'PS4 Mesa 1', type: 'PS4', establishmentId: estRes.body.id });

  consoleId = consoleRes.body.id;
});

afterAll(async () => {
  await sequelize.close();
});

describe('Sessions', () => {
  it('deve iniciar uma sessão', async () => {
    const res = await request(app)
      .post('/api/sessions/start')
      .set('Authorization', `Bearer ${token}`)
      .send({ consoleId, customerName: 'João', durationMin: 60, amountPaid: 500 });

    expect(res.status).toBe(201);
    expect(res.body.status).toBe('ACTIVE');
  });

  it('deve finalizar uma sessão', async () => {
    const startRes = await request(app)
      .post('/api/sessions/start')
      .set('Authorization', `Bearer ${token}`)
      .send({ consoleId, customerName: 'Maria', durationMin: 30, amountPaid: 250 });

    const res = await request(app)
      .patch(`/api/sessions/${startRes.body.id}/finish`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('FINISHED');
  });
});
