import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 10,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export default function () {
  const response = http.get(
    'http://localhost:3000/destinasi/15'
  );

  check(response, {
    'Detail destinasi berhasil (200)': (r) => r.status === 200,
  });

  sleep(1);
}
