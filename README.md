# SiskamLinked Public Portal (Front Office)

Portal untuk warga/driver pelapor. Fokus: membuat laporan insiden dan menampilkan transparansi jumlah petugas aktif (Patrol Service).

## Fitur
- Landing Page dengan tombol merah "Lapor".
- Formulir Pelaporan (Create Incident) ke Incident Service.
- Info Keamanan Real-time: menampilkan jumlah petugas aktif dari Patrol Service.

## Konfigurasi Lingkungan
Buat file `.env` di root proyek dan isi variabel berikut:

```
VITE_PATROL_API_URL=https://patrol.example.com/api
VITE_INCIDENT_API_URL=https://incident.example.com/api
```

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

