const request = require('supertest');
const app = require('../src/server');

describe('backend api test', () => {
  it('health should return ok', async () => {
    const res = await request(app).get('/health');
    expect(res.text).toBe('ok');
  })
  it('/api/hello returns json', async () => {
    const res = await request(app).get('/api/hello');
    expect(res.body.message).toBe('Hello from backend');
  })
  it('/api/version returns version', async () => {
    const res = await request(app).get('/api/version');
    expect(res.text).toBe('1.0.0');
  })
})
