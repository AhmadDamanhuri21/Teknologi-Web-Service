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

const endpoints = [
  '/v1/destinasi',
  '/v2/destinasi',
  '/v1/reservasi',
  '/v2/reservasi',
];

export default function () {
  for (const endpoint of endpoints) {
    const response = http.get(`${BASE_URL}${endpoint}`);

    check(response, {
      [`${endpoint} status 200`]: (r) => r.status === 200,
    });
  }

  sleep(1);
}
