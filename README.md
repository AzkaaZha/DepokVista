# 🗺️ DepokVista — Direktori Wisata Kota Depok

![React](https://img.shields.io/badge/React-18-blue)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)
![License](https://img.shields.io/badge/License-MIT-green)

> Direktori wisata Kota Depok berbasis peta & filter area (kecamatan) — lengkap dengan detail, favorit, dan peta interaktif.

---

## 📌 Tentang Proyek

**DepokVista** adalah aplikasi web yang membantu pengguna menemukan tempat wisata di Kota Depok seperti taman kota, situ/danau, tempat bermain keluarga, wisata edukasi, hingga museum.

Fokus utama aplikasi:
- Memudahkan pencarian wisata berdasarkan **kategori** dan **kecamatan**
- Menampilkan lokasi wisata lewat **peta interaktif**
- Menyimpan wisata favorit untuk dikunjungi nanti

---

## ✨ Fitur Utama

- 🔎 **Pencarian wisata** (search)
- 🧭 **Filter berdasarkan kecamatan (area)** dan kategori
- 🗺️ **Peta interaktif** (React Leaflet) dengan marker dan popup detail
- ❤️ **Favorit** (tersimpan di localStorage)
- 🌙 **Dark mode**
- 📄 **Halaman detail wisata** (foto, deskripsi, alamat, jam buka, dll)

---

## 🛠️ Teknologi yang Digunakan

| Teknologi | Kegunaan |
|----------|----------|
| React | UI utama |
| Tailwind CSS | Styling |
| React Router DOM | Routing SPA |
| React Leaflet + Leaflet | Peta interaktif |
| Zustand | State management (favorit, dll) |
| Framer Motion | Animasi |
| Lucide React | Icon |

---

## 🚀 Instalasi & Menjalankan (Local)

### Prasyarat
- Node.js (disarankan v16+)
- npm / yarn

### Langkah
```bash
# 1) install dependencies
npm install

# 2) jalanin project
npm start
