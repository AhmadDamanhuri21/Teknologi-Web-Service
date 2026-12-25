# WisataKu API
## Integrasi Microservices dan API Gateway

WisataKu API merupakan implementasi sistem informasi dan reservasi destinasi wisata menggunakan arsitektur Microservices dan API Gateway. Sistem menyediakan layanan pengelolaan destinasi, reservasi wisata, autentikasi pengguna, REST API, GraphQL, serta dokumentasi API.

---

## 1. Arsitektur Sistem

Sistem terdiri dari API Gateway, dua microservices, database MariaDB, dan layanan migrasi database.

| Komponen | Port | Fungsi |
|---|---:|---|
| API Gateway | 3000 (internal), 3001 (Docker host) | Menerima permintaan REST API dan GraphQL, autentikasi, serta meneruskan permintaan ke microservices |
| Service Destinasi | 5001 | Mengelola data destinasi wisata |
| Service Reservasi | 5002 | Mengelola data reservasi wisata |
| MariaDB | 3306 (internal), 3307 (Docker host) | Menyimpan data aplikasi |
| Migration | - | Menjalankan migrasi database menggunakan Prisma |

Komunikasi antara API Gateway dan microservices menggunakan TCP Transport melalui NestJS Microservices, ClientProxy, dan MessagePattern.

API Gateway menjadi pintu masuk utama bagi pengguna. Permintaan yang membutuhkan layanan destinasi atau reservasi diteruskan ke microservice terkait.

Autentikasi JWT dan otorisasi pengguna dikelola melalui API Gateway.

### Gambaran komunikasi sistem

```text
                 CLIENT
                    |
                    v
              API GATEWAY
          REST / GraphQL / JWT
                    |
             TCP Communication
               /          \
              v            v
       SERVICE           SERVICE
       DESTINASI         RESERVASI
              \            /
               \          /
                    v
                 DATABASE
                  MariaDB
```

---

## 2. Teknologi yang Digunakan

| Teknologi | Kegunaan |
|---|---|
| Node.js 24 | Runtime aplikasi |
| NestJS 12 | Framework backend |
| TypeScript 6 | Bahasa pemrograman |
| NestJS Microservices | Implementasi komunikasi microservices |
| TCP Transport | Komunikasi antarlayanan |
| MariaDB 12.0 | Database relasional |
| Prisma ORM 7 | Pengelolaan database |
| REST API | Antarmuka layanan berbasis HTTP |
| GraphQL | Antarmuka query dan mutation |
| Apollo Server | Integrasi GraphQL |
| JWT | Autentikasi pengguna |
| Passport | Dukungan autentikasi |
| bcrypt | Pengamanan password |
| Swagger | Dokumentasi REST API |
| Docker | Container aplikasi |
| Docker Compose | Orkestrasi container |
| k6 | Pengujian beban API |

---

## 3. Struktur Proyek

Struktur utama proyek:

```text
Tugas 5 Integrasi Microservices dan API Gateway/
|
+-- prisma/
|   +-- schema.prisma
|   +-- migrations/
|
+-- src/
|   +-- auth/
|   |   +-- dto/
|   |   +-- auth.controller.ts
|   |   +-- auth.module.ts
|   |   +-- auth.service.ts
|   |   +-- jwt-auth.guard.ts
|   |   +-- jwt.strategy.ts
|   |   +-- gql-jwt-roles.guard.ts
|   |   +-- roles.decorator.ts
|   |   +-- roles.guard.ts
|   |
|   +-- destinasi/
|   |   +-- dto/
|   |   +-- destinasi.controller.ts
|   |   +-- destinasi.module.ts
|   |   +-- destinasi.service.ts
|   |
|   +-- reservasi/
|   |   +-- dto/
|   |   +-- reservasi.controller.ts
|   |   +-- reservasi.module.ts
|   |   +-- reservasi.service.ts
|   |
|   +-- graphql/
|   |   +-- destinasi.resolver.ts
|   |   +-- destinasi.type.ts
|   |
|   +-- prisma/
|   +-- generated/
|   +-- main.ts
|   +-- service-destinasi.main.ts
|   +-- service-reservasi.main.ts
|
+-- docker-compose.yml
+-- Dockerfile
+-- .env.docker.example
+-- package.json
+-- openapi.json
+-- k6-load-test.js
+-- README.md
```

Keterangan:
- `src/main.ts`: entry point API Gateway.
- `src/service-destinasi.main.ts`: entry point Service Destinasi.
- `src/service-reservasi.main.ts`: entry point Service Reservasi.
- `src/auth/`: autentikasi dan otorisasi.
- `src/destinasi/`: modul pengelolaan destinasi pada API Gateway.
- `src/reservasi/`: modul pengelolaan reservasi pada API Gateway.
- `src/graphql/`: resolver dan tipe GraphQL.
- `src/prisma/`: layanan koneksi database.
- `prisma/`: skema dan migrasi database.
- `docker-compose.yml`: konfigurasi container.
- `k6-load-test.js`: script pengujian beban.

---

## 4. Persyaratan Sistem

Perangkat yang digunakan harus memiliki:

- Node.js versi 24 atau kompatibel.
- npm.
- MariaDB 12.0 atau Docker Desktop.
- Git (opsional).
- k6 untuk pengujian beban.
- Postman atau aplikasi sejenis untuk pengujian API.

---

## 5. Instalasi dan Konfigurasi Lokal

### 5.1 Instalasi dependensi

Jalankan:

```bash
npm install
```

### 5.2 Konfigurasi environment

Buat file `.env` pada direktori utama proyek.

Contoh konfigurasi:

```env
DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/wisataku"
JWT_SECRET="GANTI_DENGAN_SECRET_RANDOM"
PORT=3000
SERVICE_DESTINASI_HOST=localhost
SERVICE_DESTINASI_PORT=5001
SERVICE_RESERVASI_HOST=localhost
SERVICE_RESERVASI_PORT=5002
```

Sesuaikan nilai konfigurasi dengan database dan lingkungan yang digunakan. Jangan menggunakan kredensial contoh untuk penggunaan sebenarnya.

### 5.3 Generate Prisma Client

```bash
npx prisma generate --config prisma7.config.ts
```

### 5.4 Menjalankan migrasi database

```bash
npx prisma migrate deploy --config prisma7.config.ts
```

### 5.5 Build aplikasi

```bash
npm run build
```

### 5.6 Menjalankan aplikasi

Jalankan setiap layanan pada terminal terpisah setelah proses build berhasil.

Terminal 1 - Service Destinasi:

```bash
node dist/service-destinasi.main.js
```

Terminal 2 - Service Reservasi:

```bash
node dist/service-reservasi.main.js
```

Terminal 3 - API Gateway:

```bash
node dist/main.js
```

API Gateway lokal tersedia pada:

`http://localhost:3000`

---

## 6. Menjalankan dengan Docker Compose

Docker Compose digunakan untuk menjalankan database, migrasi, kedua microservices, dan API Gateway.

### 6.1 Persiapan konfigurasi

Salin file template:

```powershell
Copy-Item .env.docker.example .env.docker
```

Sesuaikan password database dan JWT secret di `.env.docker`.

Jangan membagikan file environment yang berisi kredensial asli.

### 6.2 Menjalankan seluruh layanan

```bash
docker compose --env-file .env.docker up --build -d
```

### 6.3 Memeriksa status container

```bash
docker compose --env-file .env.docker ps
```

### 6.4 Melihat log

```bash
docker compose --env-file .env.docker logs -f
```

### 6.5 Menghentikan layanan

```bash
docker compose --env-file .env.docker down
```

Container yang digunakan:

| Container | Fungsi |
|---|---|
| db | Database MariaDB |
| migrate | Migrasi database |
| service-destinasi | Microservice destinasi |
| service-reservasi | Microservice reservasi |
| api-gateway | Gateway REST API dan GraphQL |

Data database disimpan menggunakan Docker volume `wisataku_db_data` agar tetap tersedia ketika container dihentikan atau dibuat ulang.

Migration dijalankan sebelum microservices dan API Gateway aktif.

API Gateway melalui Docker dapat diakses pada:

`http://localhost:3001`

---

## 7. REST API dan Versioning

REST API menyediakan layanan pengelolaan destinasi dan reservasi.

API menggunakan URI Versioning dengan dua versi:

- V1: `/v1`
- V2: `/v2`

Kedua versi telah diuji dan dapat diakses. Pada implementasi yang diuji, keduanya masih memberikan struktur dan data respons yang sama.

### 7.1 Destinasi

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/v1/destinasi` | Mendapatkan seluruh destinasi |
| GET | `/v1/destinasi/:id` | Mendapatkan detail destinasi |
| GET | `/v1/destinasi/:id/lengkap` | Mendapatkan destinasi beserta ulasan |
| GET | `/v1/destinasi/:id/ulasan` | Mendapatkan ulasan |
| POST | `/v1/destinasi` | Menambahkan destinasi |
| PATCH | `/v1/destinasi/:id` | Memperbarui destinasi |
| DELETE | `/v1/destinasi/:id` | Menghapus destinasi |

Endpoint yang sama tersedia melalui prefix `/v2`.

### 7.2 Reservasi

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/v1/reservasi` | Membuat reservasi |
| GET | `/v1/reservasi` | Mendapatkan seluruh reservasi |
| GET | `/v1/reservasi/:id` | Mendapatkan detail reservasi |
| PATCH | `/v1/reservasi/:id/status` | Memperbarui status reservasi |
| DELETE | `/v1/reservasi/:id` | Menghapus reservasi |

Endpoint yang sama tersedia melalui prefix `/v2`.

### 7.3 Ketentuan akses

- Operasi pembacaan destinasi tersedia secara publik.
- Operasi penambahan, pembaruan, dan penghapusan destinasi dilindungi JWT dan otorisasi Admin.
- Operasi reservasi mengikuti autentikasi dan role sesuai aturan endpoint yang diterapkan.

---

## 8. Autentikasi dan Otorisasi

Sistem menggunakan JSON Web Token (JWT) untuk autentikasi pengguna.

Fitur autentikasi meliputi:
- Registrasi pengguna.
- Login pengguna.
- Pembuatan token JWT.
- Validasi token.
- Pembatasan akses berdasarkan role.

Role pengguna:
- Admin.
- Wisatawan.

JWT dikirim melalui HTTP Authorization Header dengan format:

```http
Authorization: Bearer <TOKEN>
```

Pengguna harus melakukan login untuk memperoleh token sebelum mengakses endpoint yang membutuhkan autentikasi.

Otorisasi digunakan untuk membatasi operasi tertentu berdasarkan hak akses pengguna.

Mutation GraphQL yang dilindungi membutuhkan token dan role Admin. Query GraphQL publik tetap dapat diakses tanpa token.

---

## 9. GraphQL

Selain REST API, sistem menyediakan GraphQL menggunakan Apollo Server dan NestJS GraphQL.

GraphQL dapat diakses melalui:

`http://localhost:3001/graphql`

Untuk lingkungan lokal:

`http://localhost:3000/graphql`

GraphQL menyediakan operasi query dan mutation untuk pengelolaan data destinasi.

Operasi yang telah diuji meliputi:
- Mengambil seluruh data destinasi.
- Mengambil destinasi berdasarkan ID.
- Mencari destinasi berdasarkan kategori.
- Mengambil field bertingkat.
- Menambahkan destinasi.
- Memperbarui destinasi.
- Menghapus destinasi.

Query publik dapat dijalankan tanpa token.

Mutation yang dilindungi membutuhkan JWT dengan role Admin.

Pengujian keamanan GraphQL telah menunjukkan:
- Mutation tanpa token ditolak dengan kesalahan autentikasi.
- Mutation menggunakan token Admin berhasil.

---

## 10. Composition Endpoint

Composition endpoint digunakan untuk menggabungkan data dari layanan yang berbeda melalui API Gateway.

Endpoint:

```http
GET /v1/destinasi/:id/lengkap
```

Contoh:

```http
GET http://localhost:3001/v1/destinasi/1/lengkap
```

Endpoint ini menggabungkan data destinasi dari Service Destinasi dengan informasi ulasan yang disediakan oleh API Gateway.

Contoh hasil pengujian:

```json
{
  "destinasi": {
    "id": 1,
    "nama": "Pantai Tanjung Aan",
    "kategori": "Pantai",
    "lokasi": "Lombok Tengah",
    "deskripsi": "Pantai dengan pasir putih dan air laut yang jernih.",
    "hargaTiket": 15000,
    "hargaDewasa": 15000,
    "hargaAnak": 15000,
    "ratingRata": 4.8
  },
  "ulasan": []
}
```

Field `ulasan` dapat berupa array kosong apabila belum terdapat data ulasan untuk destinasi tersebut.

---

## 11. Dokumentasi Swagger

Swagger digunakan untuk melihat dokumentasi dan mencoba REST API.

Swagger UI:

- Lokal: `http://localhost:3000/api/docs`
- Docker: `http://localhost:3001/api/docs`

Spesifikasi OpenAPI tersedia pada file:

`openapi.json`

Swagger membantu pengujian endpoint, parameter, request body, dan respons API.

---

## 12. Database

Sistem menggunakan MariaDB sebagai database relasional dan Prisma ORM untuk pengelolaan data.

Model utama:
- Destinasi.
- User.
- Reservasi.

Skema database berada pada:

`prisma/schema.prisma`

Riwayat migrasi berada pada:

`prisma/migrations/`

Migrasi dijalankan menggunakan Prisma Migrate.

---

## 13. Pengujian Sistem

Pengujian dilakukan untuk memastikan fungsi dan integrasi komponen sistem berjalan sesuai kebutuhan.

### 13.1 Pengujian REST API

Pengujian REST API mencakup:
- Pengambilan data destinasi.
- Pengelolaan destinasi.
- Pengelolaan reservasi.
- Validasi autentikasi.
- Pengujian otorisasi berdasarkan role.

Seluruh 27 pengujian REST yang dilaporkan telah diselesaikan.

### 13.2 Pengujian GraphQL

Pengujian mencakup query, mutation, operasi CRUD, serta validasi keamanan mutation.

Mutation tanpa token ditolak, sedangkan mutation dengan token Admin berhasil.

### 13.3 Pengujian Composition Endpoint

Pengujian dilakukan pada:

`GET /v1/destinasi/1/lengkap`

Hasilnya menunjukkan data destinasi dan field ulasan berhasil dikembalikan dalam satu respons.

### 13.4 Pengujian API Versioning

Pengujian dilakukan terhadap:
- `GET /v1/destinasi`
- `GET /v2/destinasi`

Kedua endpoint berhasil memberikan respons.

### 13.5 Pengujian Docker

Pengujian dilakukan dengan memeriksa status container database, migration, Service Destinasi, Service Reservasi, dan API Gateway.

### 13.6 Pengujian Beban Menggunakan k6

Pengujian beban dilakukan menggunakan file:

`k6-load-test.js`

Konfigurasi pengujian:
- Virtual Users: 10.
- Durasi: 30 detik.
- Endpoint: V1 dan V2 destinasi serta reservasi.

Hasil pengujian:

| Parameter | Hasil |
|---|---:|
| Virtual Users | 10 |
| Durasi | 30 detik |
| Total HTTP Requests | 1.160 |
| Total Checks | 1.160 |
| Checks Berhasil | 100% |
| Checks Gagal | 0 |
| HTTP Request Failed | 0,00% |
| Average Response Time | 9,78 ms |
| P95 Response Time | 19,48 ms |
| Maximum Response Time | 437,98 ms |

Ambang batas pengujian:
- HTTP request gagal kurang dari 1%.
- P95 response time kurang dari 1.000 ms.

Kedua threshold berhasil dilewati pada skenario pengujian tersebut.

Hasil ini menunjukkan bahwa API berhasil memenuhi kriteria pengujian beban yang ditetapkan untuk skenario tersebut. Hasil ini tidak dimaksudkan sebagai pengukuran kapasitas maksimum sistem.

---

## 14. Keamanan Sistem

Beberapa ketentuan keamanan yang diterapkan:
- Password pengguna diamankan menggunakan bcrypt.
- Autentikasi menggunakan JWT.
- Otorisasi menggunakan role pengguna.
- Endpoint tertentu dibatasi berdasarkan hak akses.
- Mutation GraphQL dilindungi autentikasi dan otorisasi.
- Kredensial database dan JWT secret disimpan dalam environment variable.
- File environment yang berisi kredensial asli tidak boleh dibagikan atau diunggah ke repositori publik.

Gunakan secret yang kuat dan ganti kredensial contoh sebelum menjalankan aplikasi pada lingkungan sebenarnya.

---

## 15. Kesimpulan

Proyek WisataKu API mengimplementasikan integrasi Microservices dan API Gateway menggunakan NestJS. Sistem memiliki dua microservices, yaitu Service Destinasi dan Service Reservasi, yang berkomunikasi melalui TCP.

API Gateway menyediakan REST API dengan URI Versioning, GraphQL, autentikasi JWT, otorisasi berdasarkan role, serta composition endpoint.

Docker Compose digunakan untuk menjalankan komponen aplikasi dan database dalam container. Swagger digunakan untuk dokumentasi REST API, sedangkan k6 digunakan untuk pengujian beban.

Berdasarkan pengujian yang telah dilakukan, fitur-fitur yang diuji berhasil berjalan sesuai hasil pengujian yang dilaporkan.

---

**Mata Kuliah:** Teknologi Web Service
**Proyek:** WisataKu API
**Topik:** Integrasi Microservices dan API Gateway
