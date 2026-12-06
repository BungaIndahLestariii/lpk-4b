# REST API LPK 4B — Express & MongoDB Atlas

REST API sederhana untuk manajemen data *items* menggunakan **Node.js**, **Express**, **Mongoose**, dan **MongoDB Atlas**.

## Teknologi yang Digunakan
- Node.js & Express
- Mongoose (ODM MongoDB)
- MongoDB Atlas (`pbp_db`, collection `items` / `Item`)
- `dotenv` untuk konfigurasi variabel lingkungan

## Menjalankan Proyek Secara Lokal
1. Instal dependensi:
   ```bash
   npm install
   ```
2. Buat file `.env` di root folder (jangan di-commit ke GitHub):
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/pbp_db
   ```
3. Jalankan server:
   ```bash
   node server.js
   ```

## Daftar Endpoint API
| Method | Endpoint | Fungsi | Status |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/items` | Tambah item baru | `201` |
| `GET` | `/api/items` | Ambil semua item | `200` |
| `GET` | `/api/items/:id` | Ambil satu item berdasarkan `_id` | `200` / `404` / `400` |
| `PUT` | `/api/items/:id` | Perbarui data item berdasarkan `_id` | `200` / `404` |
| `DELETE` | `/api/items/:id` | Hapus item berdasarkan `_id` | `200` / `404` |

## Pengujian & Dokumentasi
- Pengujian dilakukan menggunakan **Postman** (`POST`, `GET All`, `GET by ID`, `PUT`, `DELETE`) dengan verifikasi `_id`, `createdAt`, `updatedAt`, dan persistensi data setelah server di-restart[cite: 9].
- Data tersimpan permanen di **MongoDB Atlas** pada database `pbp_db`[cite: 9].