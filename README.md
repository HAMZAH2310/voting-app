# Premium Voting Application 🗳️

A modern, responsive, and secure Web Voting Application built with **React (Vite)** on the frontend, **Node.js (Express)** on the backend, and **SQLite (better-sqlite3)** for lightweight, fast data storage. 

This repository contains both the frontend and backend applications configured to work together seamlessly.

---

## 🇮🇩 Bahasa Indonesia

### 📋 Fitur Utama
1. **Panel Admin (`/admin`)**:
   - Membuat polling baru dengan minimal 2 opsi (pilihan).
   - Menghapus polling.
   - Mengambil tautan voting (token) unik secara langsung untuk pemilih.
   - Masuk langsung ke halaman hasil vote.
2. **Halaman Vote Pemilih (`/vote/:token`)**:
   - Antarmuka premium bertema gelap (*Dark Glassmorphism*) dengan indikator radio kustom.
   - Satu token hanya dapat digunakan **satu kali** untuk menjamin keamanan suara.
3. **Statistik Hasil (`/results/:pollId`)**:
   - Visualisasi hasil suara secara real-time dengan progress bar animasi.

### 🛠️ Prasyarat
Pastikan Anda sudah menginstal:
* [Node.js](https://nodejs.org/) (Versi 16 atau lebih baru)
* npm (Bawaan dari Node.js)

### 🚀 Cara Menjalankan Aplikasi

#### 1. Setup & Jalankan Backend
Buka terminal baru di folder root proyek:
```bash
cd backend
npm install
node server.js
```
* Backend akan berjalan di **`http://localhost:4000`**.
* File database SQLite otomatis dibuat di `/backend/db/voting.db`.

#### 2. Setup & Jalankan Frontend
Buka terminal baru lagi (tetap biarkan terminal backend berjalan):
```bash
cd frontend
npm install
npm run dev
```
* Frontend akan berjalan di **`http://localhost:5173`**.
* Terdapat proxy otomatis dari port `5173` ke backend port `4000` untuk semua request `/api`.

---

## 🇬🇧 English

### 📋 Key Features
1. **Admin Panel (`/admin`)**:
   - Create new polls with at least 2 options.
   - Delete existing polls.
   - Instantly fetch unique voting tokens for voters.
   - Direct link to real-time results page.
2. **Voter Page (`/vote/:token`)**:
   - Premium Dark Glassmorphism interface with smooth select animations.
   - Secure voting token system where each token is strictly **single-use**.
3. **Live Results (`/results/:pollId`)**:
   - Real-time vote counts and percentage visualization with animated progress bars.

### 🛠️ Prerequisites
Ensure you have the following installed:
* [Node.js](https://nodejs.org/) (Version 16 or newer)
* npm (Bundled with Node.js)

### 🚀 Running the Application

#### 1. Setup & Run Backend
Open a new terminal in the project's root directory:
```bash
cd backend
npm install
node server.js
```
* The backend server will run at **`http://localhost:4000`**.
* SQLite database file is automatically initialized at `/backend/db/voting.db`.

#### 2. Setup & Run Frontend
Open another terminal (leave the backend terminal running):
```bash
cd frontend
npm install
npm run dev
```
* The frontend development server will run at **`http://localhost:5173`**.
* All `/api` requests are automatically proxied to backend port `4000`.
