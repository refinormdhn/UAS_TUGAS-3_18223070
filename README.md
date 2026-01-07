# SiskamLinked - Incident Reporting System

**Sistem Pelaporan Kejadian Keamanan Lingkungan untuk Warga** - Aplikasi web untuk melaporkan kejadian keamanan dengan auto-assignment petugas terdekat.

## Deskripsi

SiskamLinked adalah aplikasi React untuk **pelapor** yang menyediakan:
- **Pelaporan kejadian darurat** secara cepat dan mudah
- **Auto-assignment petugas terdekat** berdasarkan lokasi kejadian
- **Kontak langsung** ke petugas yang ditugaskan via telepon
- **Monitoring petugas aktif** yang sedang bertugas di lapangan
- **Integrasi 2 microservice** (Incident Service & Patrol Service)

## Arsitektur Integrasi Microservice

Aplikasi ini mengintegrasikan **2 microservice** yang berjalan independen:

| Service | Deskripsi | Port | Developer |
|---------|-----------|------|-----------|
| **Incident Service** | Manajemen laporan kejadian/incident dari warga | 18223070 | Muhammad Refino Ramadhan |
| **Patrol Service** | Manajemen petugas keamanan, autentikasi, dan data petugas aktif | 18223066 | Nazwan Siddqi Muttaqin |


## Fitur Utama

### 1. Halaman Beranda (`/`)
- Landing page aplikasi SiskamLinked
- Informasi tentang sistem pelaporan kejadian
- Akses cepat ke halaman pelaporan

### 2. Halaman Lapor Kejadian (`/report`) ⭐
Halaman utama untuk **warga melaporkan kejadian** dengan fitur:

#### Fitur Incident Service (Dikerjakan oleh Muhammad Refino Ramadhan - 18223070)
- **Form Pelaporan**: Input nama, lokasi, jenis kejadian, dan deskripsi
- **Auto-assign Petugas Terdekat**: Sistem otomatis menugaskan petugas berdasarkan lokasi
- **Tampilan Petugas yang Ditugaskan**: Menampilkan detail petugas dengan nomor telepon yang dapat diklik
- **Simpan ke Database**: Menyimpan laporan beserta petugas yang ditugaskan

#### Fitur Patrol Service (Dikerkajan oleh Nazwan Siddqi Muttaqin - 18223066)
- **Daftar Petugas Aktif**: Monitoring real-time petugas yang sedang bertugas
- **Detail Petugas**: Nama, posisi, nomor telepon (clickable), dan lokasi
- **Status Online**: Jumlah petugas aktif yang sedang bertugas
- **Auto-refresh**: Data petugas terupdate setiap 30 detik

#### Algoritma Penugasan Petugas
1. **Exact Match**: Cari petugas dengan lokasi yang sama persis
2. **Partial Match**: Cari petugas di area terdekat (parsing lokasi)
3. **Fallback**: Tugaskan petugas pertama yang tersedia

#### Stats & Monitoring
- Total petugas aktif online
- Petugas yang ditugaskan ke laporan
- Kontak langsung via nomor telepon
- Status microservice (Incident & Patrol)

## Tech Stack

| Technology | Version | Deskripsi |
|------------|---------|-----------|
| React | 18.x | UI Library |
| Vite | 5.x | Build Tool |
| React Router | 6.x | Routing |
| Axios | 1.x | HTTP Client |
| Tailwind CSS | 3.x | Styling |

## Instalasi & Menjalankan

### Prerequisites
- Node.js >= 18.x
- npm atau yarn

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/refinormdhn/UAS_TUGAS-3_18223070
   cd siskamlinked-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi environment**
   
   Buat file `.env` di root directory:
   ```env
   VITE_PATROL_API_URL=http://18223066.tesatepadang.space
   VITE_INCIDENT_API_URL=http://18223070.tesatepadang.space
   ```

4. **Jalankan development server**
   ```bash
   npm run dev
   ```

5. **Akses aplikasi**
   
   Buka browser dan akses `http://localhost:5173`

## Struktur Project

```
src/
├── components/
│   └── Navbar.jsx        
├── pages/
│   ├── Home.jsx         
│   ├── Login.jsx        
│   └── Report.jsx    
└── services/
    └── api.js         
```

## API Endpoints yang Digunakan

### Incident Service (Dikerjakan oleh Muhammad Refino Ramadhan - 18223070)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/incidents` | Buat laporan baru dengan petugas yang ditugaskan |
| GET | `/incidents` | Get semua laporan kejadian |
| PUT | `/incidents/:id` | Update status atau assign petugas ke laporan |
**Data yang Disimpan:**
```javascript
{
  reporter_name: string,
  location: string,
  incident_type: string,
  description: string,
  assigned_officer_id: number, 
  assigned_officer_name: string, 
  assigned_officer_phone: string  
}
```

### Patrol Service (Dikerkajan oleh Nazwan Siddqi Muttaqin - 18223066)

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| POST | `/auth/login` | Login petugas/admin |
| GET | `/officers` | Get semua petugas |
| GET | `/officers?status=on_duty` | Get petugas yang sedang aktif bertugas |
## Cara Menggunakan (Untuk Warga/Pelapor)

1. **Buka aplikasi** - Akses halaman utama atau langsung ke `/report`

2. **Isi form pelaporan:**
   - Nama Pelapor
   - Lokasi Kejadian (contoh: "Blok A", "Gedung Utama", "Sektor B")
   - Jenis Kejadian (Pencurian/Kebakaran/Medis/Vandalisme/dll)
   - Deskripsi Kejadian (kronologi singkat)

3. **Klik "Kirim Laporan"**
   - Sistem otomatis menugaskan petugas terdekat berdasarkan lokasi
   - Data laporan tersimpan ke Incident Service

4. **Lihat petugas yang ditugaskan:**
   - Nama dan posisi petugas
   - Lokasi petugas
   - Nomor telepon (klik untuk menghubungi langsung)

5. **Hubungi petugas** - Klik nomor telepon untuk menghubungi via telpon

6. **Monitor petugas aktif** - Lihat daftar petugas yang sedang bertugas di panel kanan

## Developer

| NIM | Nama | Service |
|-----|------|---------|
| 18223070 | Muhammad Refino Ramadhan | **Incident Service** |
| 18223066 | Nazwan Siddqi Muttaqin | **Patrol Service** |

---

**SiskamLinked** - Sistem Keamanan Lingkungan Terintegrasi © 2026
