import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '30s',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

const BASE_URL = 'http://localhost:3001';
const token = __ENV.K6_ADMIN_TOKEN;

if (!token) {
  throw new Error('JWT Admin belum diatur pada environment variable.');
}

const endpoints = [
  { path: '/v1/destinasi', admin: false },
  { path: '/v2/destinasi', admin: false },
  { path: '/v1/reservasi', admin: true },
  { path: '/v2/reservasi', admin: true },
];

export default function () {
  for (const endpoint of endpoints) {
    const params = endpoint.admin
      ? { headers: { Authorization: `Bearer ${token}` } }
      : {};

    const response = http.get(`${BASE_URL}${endpoint.path}`, params);

    check(response, {
      [`${endpoint.path} status 200`]: (r) => r.status === 200,
    });
  }

  sleep(1);
}
