# 🎟️ Eventrouz

**Eventrouz** adalah platform manajemen dan penemuan acara (_event management & ticketing platform_) modern yang dirancang untuk mempermudah penyelenggara dalam membuat, mengelola, dan mempromosikan acara, sekaligus memberikan pengalaman pemesanan tiket yang mulus bagi peserta.

---

## ✨ Fitur Utama

- **Eksplorasi & Pencarian Acara:** Temukan berbagai acara berdasarkan kategori, lokasi, tanggal, maupun kata kunci.
- **Manajemen Tiket & Reservasi:** Sistem pemesanan tiket cepat dengan dukungan berbagai kategori tiket (VIP, Reguler, _Early Bird_) dan pembuatan _E-Ticket_ otomatis dengan QR Code.
- **Dashboard Penyelenggara (_Organizer_):** Pantau penjualan tiket secara _real-time_, kelola daftar event beserta kategori tiket.
- **Check-in Digital:** Pemindaian QR Code untuk validasi tiket masuk peserta di lokasi acara secara cepat.
- **Integrasi Pembayaran:** Mendukung berbagai metode pembayaran digital (_Virtual Account_, _E-Wallet_, dan kartu kredit/debit).

---

## 🛠️ Teknologi yang Digunakan

_(Sesuaikan bagian ini dengan tech stack yang Anda gunakan)_

- **Frontend:** Next.js, Tailwind CSS, Shadcn
- **Backend:** Laravel
- **Database:** MySQL
- **Storage:** Appwrite
- **Autentikasi:** Auth Sanctum
- **Payment Gateway:** Midtrans
- **Deployment:** Netlify (Frontend) & Wasmer (Backend)

---

## 📁 Struktur Proyek

```text
├── app/                  # Halaman, route, dan API route (Next.js App Router)
│   ├── (auth)/           # Route grup untuk autentikasi (login, register, dll.)
│   ├── actions/          # Server actions untuk mutasi data
│   ├── admin/            # Halaman dan fitur khusus panel admin
│   ├── api/              # Endpoint API internal aplikasi
│   ├── events/           # Halaman daftar, detail, dan pengelolaan event
│   ├── orders/           # Halaman riwayat dan detail pesanan
│   ├── profile/          # Halaman profil dan pengaturan pengguna
│   ├── tickets/          # Halaman pengelolaan dan tampilan tiket
│   ├── favicon.ico       # Ikon tab browser
│   ├── globals.css       # Gaya CSS global
│   ├── layout.tsx        # Root layout aplikasi
│   ├── not-found.tsx     # Halaman kustom untuk rute tidak ditemukan (404)
│   └── page.tsx          # Halaman utama (landing page)
├── components/           # Komponen UI yang dapat digunakan kembali
├── database/             # Skema, konfigurasi, migrasi, atau utilitas database
├── hooks/                # Custom React hooks
├── lib/                  # Fungsi utilitas, helper, dan konfigurasi pihak ketiga
├── public/               # Aset statis publik (gambar, ikon, dll.)
├── types/                # Definisi tipe data TypeScript
└── README.md             # Dokumentasi proyek
```

## ✨ Deployed Link

- **Eventrouz App**- [Link](https://eventrouz.netlify.app)
- **Backend Eventrouz App** - [Link](https://api-eventrouz.wasmer.app/api/v1/events)

---

## 📄 Lisensi

Proyek ini dilisensikan di bawah [MIT License](LICENSE).

---

Dibuat oleh **mrakasondara**
