
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  vus: 5,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
  },
};

export function setup() {
  const login = http.post(
    'http://localhost:3000/auth/login',
    JSON.stringify({
      email: __ENV.ADMIN_EMAIL,
      password: __ENV.ADMIN_PASSWORD,
    }),
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );

  if (login.status !== 200) {
    throw new Error(`Login gagal: ${login.status}`);
  }

  return { token: login.json('access_token') };
}

export default function (data) {
  const payload = JSON.stringify({
    nama: `Wisata Uji k6 ${__VU}-${__ITER}`,
    kategori: 'Alam',
    lokasi: 'Lombok Tengah',
    deskripsi: 'Pengujian POST destinasi menggunakan k6.',
    hargaTiket: 15000,
    ratingRata: 4.5,
  });

  const response = http.post(
    'http://localhost:3000/destinasi',
    payload,
    {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${data.token}`,
      },
    }
  );

  check(response, {
    'Destinasi berhasil dibuat (201)': (r) => r.status === 201,
  });

  sleep(1);
}
