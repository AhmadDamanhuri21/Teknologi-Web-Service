
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = 'http://localhost:3000';

// HTTP 200 dan 403 dianggap sebagai respons yang diharapkan
http.setResponseCallback(http.expectedStatuses(200, 403));

export const options = {
  vus: 5,
  duration: '1m',
  thresholds: {
    http_req_failed: ['rate<0.01'],
    http_req_duration: ['p(95)<1000'],
    checks: ['rate>0.99'],
  },
};

export function setup() {
  const response = http.post(
    `${BASE_URL}/auth/login`,
    JSON.stringify({
      email: __ENV.USER_EMAIL,
      password: __ENV.USER_PASSWORD,
    }),
    {
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (response.status !== 200) {
    throw new Error(`Login gagal: ${response.status}`);
  }

  return {
    token: response.json('access_token'),
  };
}

export default function (data) {
  const headers = {
    Authorization: `Bearer ${data.token}`,
    'Content-Type': 'application/json',
  };

  const getResponse = http.get(
    `${BASE_URL}/destinasi`,
    { headers }
  );

  check(getResponse, {
    'Wisatawan GET destinasi (200)': (r) => r.status === 200,
  });

  const postResponse = http.post(
    `${BASE_URL}/destinasi`,
    JSON.stringify({
      nama: `Uji Wisatawan ${__VU}-${__ITER}`,
      kategori: 'Alam',
      lokasi: 'Lombok Tengah',
      deskripsi: 'Pengujian hak akses wisatawan.',
      hargaTiket: 10000,
      ratingRata: 4.5,
    }),
    { headers }
  );

  check(postResponse, {
    'Wisatawan POST ditolak (403)': (r) => r.status === 403,
  });

  const patchResponse = http.patch(
    `${BASE_URL}/destinasi/15`,
    JSON.stringify({
      nama: 'Percobaan perubahan oleh wisatawan',
    }),
    { headers }
  );

  check(patchResponse, {
    'Wisatawan PATCH ditolak (403)': (r) => r.status === 403,
  });

  const deleteResponse = http.del(
    `${BASE_URL}/destinasi/15`,
    null,
    { headers }
  );

  check(deleteResponse, {
    'Wisatawan DELETE ditolak (403)': (r) => r.status === 403,
  });

  sleep(1);
}
