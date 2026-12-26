import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'http://localhost:3000';

export const options = {
  stages: [
    { duration: '30s', target: 5 },
    { duration: '1m', target: 10 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export function setup() {
  const payload = JSON.stringify({
    email: __ENV.ADMIN_EMAIL,
    password: __ENV.ADMIN_PASSWORD,
  });

  const response = http.post(
    `${BASE_URL}/auth/login`,
    payload,
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  check(response, {
    'Login Admin berhasil': (r) => r.status === 200,
  });

  if (response.status !== 200) {
    throw new Error(`Login gagal: ${response.status} ${response.body}`);
  }

  const token = response.json('access_token');

  if (!token) {
    throw new Error('Access token tidak ditemukan');
  }

  return { token };
}

export default function (data) {
  const response = http.get(
    `${BASE_URL}/destinasi`,
    {
      headers: {
        Authorization: `Bearer ${data.token}`,
      },
    }
  );

  check(response, {
    'GET destinasi berhasil': (r) => r.status === 200,
  });

  sleep(1);
}
