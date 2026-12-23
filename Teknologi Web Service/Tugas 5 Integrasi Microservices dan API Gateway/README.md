\# WisataKu API

\## Integrasi Microservices dan API Gateway



Proyek ini merupakan implementasi integrasi arsitektur Microservices dan API Gateway pada sistem WisataKu, sebuah platform informasi dan reservasi destinasi wisata.



\## 1. Arsitektur Sistem



Sistem terdiri dari tiga aplikasi utama:



| Komponen | Port | Fungsi |

|---|---:|---|

| API Gateway | 3000 | Menangani permintaan REST API dan meneruskan permintaan ke microservices |

| Service Destinasi | 5001 | Mengelola data destinasi wisata |

| Service Reservasi | 5002 | Mengelola data reservasi wisata |



Komunikasi antara API Gateway dan kedua microservices menggunakan TCP melalui NestJS Microservices dengan mekanisme ClientProxy dan MessagePattern.



\## 2. Teknologi



\- Node.js

\- NestJS

\- TypeScript

\- NestJS Microservices

\- TCP Transport

\- MariaDB

\- Prisma ORM

\- Docker dan Docker Compose

\- REST API

\- Swagger



\## 3. Struktur Proyek



\- `src/main.ts` — entry point API Gateway.

\- `src/service-destinasi.main.ts` — entry point Service Destinasi.

\- `src/service-reservasi.main.ts` — entry point Service Reservasi.

\- `src/destinasi/` — modul API Gateway untuk destinasi.

\- `src/reservasi/` — modul API Gateway untuk reservasi.

\- `src/service-destinasi.controller.ts` — penerima pesan Service Destinasi.

\- `src/reservasi/service-reservasi.controller.ts` — penerima pesan Service Reservasi.

\- `prisma/` — skema database dan migrasi.

\- `test/` — pengujian aplikasi.



\## 4. Persyaratan



Pastikan perangkat telah memiliki:



\- Node.js versi 24 atau kompatibel.

\- npm.

\- MariaDB 12.0 atau Docker Desktop.



\## 5. Instalasi Lokal



Instal dependensi:



```bash

npm install

```



Buat file `.env` berdasarkan konfigurasi berikut:



```env

DATABASE\_URL="mysql://USER:PASSWORD@localhost:3306/wisataku"

JWT\_SECRET="GANTI\_DENGAN\_SECRET\_RANDOM"

PORT=3000

SERVICE\_DESTINASI\_HOST=localhost

SERVICE\_DESTINASI\_PORT=5001

SERVICE\_RESERVASI\_HOST=localhost

SERVICE\_RESERVASI\_PORT=5002

```



Sesuaikan konfigurasi database dengan MariaDB yang digunakan.



Generate Prisma Client dan jalankan migrasi:



```bash

npx prisma generate --config prisma7.config.ts

npx prisma migrate deploy --config prisma7.config.ts

```



Build aplikasi:



```bash

npm run build

```



Jalankan masing-masing aplikasi pada terminal terpisah.



\*\*Terminal 1 — Service Destinasi\*\*



```bash

node dist/service-destinasi.main.js

```



\*\*Terminal 2 — Service Reservasi\*\*



```bash

node dist/service-reservasi.main.js

```



\*\*Terminal 3 — API Gateway\*\*



```bash

node dist/main.js

```



API Gateway berjalan pada port 3000.



\## 6. Menjalankan dengan Docker Compose



Salin template konfigurasi:



```bash

cp .env.docker.example .env.docker

```



Ubah password database dan JWT secret di `.env.docker`.



Jalankan layanan:



```bash

docker compose --env-file .env.docker up --build -d

```



Periksa status container:



```bash

docker compose --env-file .env.docker ps

```



Lihat log:



```bash

docker compose --env-file .env.docker logs -f

```



Hentikan layanan:



```bash

docker compose --env-file .env.docker down

```



API Gateway melalui Docker menggunakan port host 3001.



\## 7. Endpoint API



Base URL lokal:



`http://localhost:3000`



Base URL Docker:



`http://localhost:3001`



\### Destinasi



| Method | Endpoint | Fungsi |

|---|---|---|

| GET | `/destinasi` | Mendapatkan semua destinasi |

| GET | `/destinasi/:id` | Mendapatkan detail destinasi |

| GET | `/destinasi/:id/lengkap` | Mendapatkan destinasi beserta ulasan |

| GET | `/destinasi/:id/ulasan` | Mendapatkan ulasan contoh |

| POST | `/destinasi` | Menambahkan destinasi |

| PATCH | `/destinasi/:id` | Memperbarui destinasi |

| DELETE | `/destinasi/:id` | Menghapus destinasi |



\### Reservasi



| Method | Endpoint | Fungsi |

|---|---|---|

| POST | `/reservasi` | Membuat reservasi |

| GET | `/reservasi` | Mendapatkan semua reservasi |

| GET | `/reservasi/:id` | Mendapatkan detail reservasi |

| PATCH | `/reservasi/:id/status` | Memperbarui status reservasi |

| DELETE | `/reservasi/:id` | Menghapus reservasi |



Pada implementasi saat ini, operasi penambahan, pembaruan, dan penghapusan destinasi dilindungi autentikasi JWT dan otorisasi admin.



\## 8. Endpoint Agregasi



Endpoint:



`GET /destinasi/:id/lengkap`



Endpoint ini menggabungkan data destinasi yang diperoleh melalui Service Destinasi dengan data ulasan statis yang dikelola oleh API Gateway.



Contoh:



`GET http://localhost:3000/destinasi/6/lengkap`



\## 9. Dokumentasi Swagger



Swagger UI tersedia pada:



`http://localhost:3000/api/docs`



Jika menggunakan Docker:



`http://localhost:3001/api/docs`



Dokumentasi OpenAPI juga tersedia dalam file `openapi.json`.



\## 10. Database



Database menggunakan MariaDB dengan Prisma ORM.



Model utama:



\- Destinasi

\- User

\- Reservasi



Skema database berada pada `prisma/schema.prisma`, sedangkan riwayat migrasi berada pada `prisma/migrations/`.



\## 11. Catatan Keamanan



\- Jangan mengunggah file `.env` atau `.env.docker` yang berisi kredensial asli.

\- Gunakan `.env.docker.example` sebagai template konfigurasi.

\- Ganti password dan JWT secret sebelum menjalankan aplikasi.

\- Jangan membagikan kredensial database atau token autentikasi.



\---



\*\*Mata Kuliah:\*\* Teknologi Web Service

\*\*Proyek:\*\* WisataKu API

\*\*Topik:\*\* Integrasi Microservices dan API Gateway
