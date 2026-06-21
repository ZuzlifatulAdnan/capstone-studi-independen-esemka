# EsEmKa — Estimasi Emisi Karbon (Laravel)

Aplikasi web untuk meningkatkan kesadaran emisi karbon: berisi **kalkulator jejak
karbon**, **artikel** edukasi, **kampanye aksi lingkungan**, dan **panel admin**
lengkap dengan **pengaturan situs** (branding, SEO, kontak & media sosial).

Migrasi dari website PHP vanilla ke **Laravel 13 + Inertia.js**, dengan kombinasi
dua framework frontend:

- **Halaman publik → Vue 3** (Inertia)
- **Panel admin → React 19** (Inertia)
- **Tailwind CSS v4** untuk styling, **Vite** untuk bundling
- **Laravel Fortify** untuk autentikasi (login via username **atau** email)
- **Spatie laravel-permission** untuk RBAC (role & permission)

> Project lama (PHP vanilla) tetap ada di folder induk sebagai referensi.

---

## Daftar isi

- [Arsitektur dua framework](#arsitektur-dua-framework-dual-inertia-root)
- [Persyaratan](#persyaratan)
- [Instalasi cepat](#instalasi-cepat)
- [Menjalankan](#menjalankan)
- [Akun bawaan](#akun-bawaan-seeder)
- [Fitur](#fitur)
- [Pengaturan Situs (branding, SEO, sosial media)](#pengaturan-situs-branding-seo--media-sosial)
- [SEO](#seo)
- [RBAC](#rbac-spatie)
- [Struktur penting](#struktur-penting)
- [Perintah berguna](#perintah-berguna)
- [Troubleshooting](#troubleshooting)

---

## Arsitektur dua framework (dual Inertia root)

Satu aplikasi Laravel melayani dua "root" Inertia yang berbeda framework:

| Bagian | Root view | Entry Vite | Halaman |
|--------|-----------|------------|---------|
| Publik (Vue) | `resources/views/app.blade.php` | `resources/js/public/main.ts` | `resources/js/public/pages/**/*.vue` |
| Admin (React) | `resources/views/admin.blade.php` | `resources/js/admin/main.tsx` | `resources/js/admin/pages/**/*.tsx` |

Pemilihan root dilakukan otomatis di `app/Http/Middleware/HandleInertiaRequests.php`
(method `rootView()`): route `admin/*` → React, selain itu → Vue.

Kedua root menyertakan partial `resources/views/partials/head-meta.blade.php`
yang merender favicon, `<title>`, dan seluruh meta SEO secara dinamis dari
**Pengaturan Situs**.

---

## Persyaratan

- PHP 8.3+ (diuji dengan 8.4)
- Composer 2
- Node.js 20+ & npm
- MySQL 8 (database bernama `esemka`)

## Instalasi cepat

```bash
composer install
npm install

# .env sudah dikonfigurasi untuk MySQL "esemka" (root tanpa password).
# Sesuaikan kredensial DB bila perlu, lalu:
php artisan key:generate
php artisan migrate:fresh --seed
npm run build
```

> **Upload logo/favicon** ditulis ke `public/uploads/` (disk `uploads`), jadi
> **tidak perlu** `php artisan storage:link` untuk fitur Pengaturan Situs.

## Menjalankan

```bash
# Mode produksi (pakai aset hasil build):
php artisan serve --port=8090
# buka http://127.0.0.1:8090

# Mode pengembangan (dengan hot-reload Vite):
composer run dev
```

> Catatan: port 8000 di mesin ini sudah dipakai aplikasi lain, jadi contoh memakai 8090.

## Akun bawaan (seeder)

| Role  | Login (username / email)            | Password   | Tujuan setelah login |
|-------|-------------------------------------|------------|----------------------|
| admin | `admin` / `admin@esemka.test`       | `password` | `/admin` (React)     |
| user  | `warga` / `user@esemka.test`        | `password` | `/` (Vue)            |

Login menerima **username maupun email** pada field yang sama.

---

## Fitur

### Publik (Vue)
- **Beranda** (`/`) — hero, profil singkat, statistik, artikel terbaru
- **Tentang** (`/about`) — profil tim & nilai
- **Artikel** (`/artikel`) — daftar artikel
- **Aksi Lingkungan** (`/aksi`) — kampanye + artikel (perlu login)
- **Kalkulator** (`/kalkulator`, perlu login) — `kWh×0.546 + bensin×2.392 + diesel×2.663` kg CO₂
- **Login / Register** (`/login`, `/register`)
- **Navbar & Footer dinamis** — logo, nama aplikasi, deskripsi, ikon media sosial,
  dan info kontak semuanya diambil dari Pengaturan Situs.

### Admin (React) — `/admin`, dilindungi `auth` + `role:admin`
- **Dashboard** — ringkasan jumlah data
- **CRUD Aksi Lingkungan**
- **CRUD Artikel**
- **CRUD Pengguna** (termasuk pemilihan role)
- **Pengaturan Situs** (`/admin/settings`) — branding, SEO, kontak & media sosial

---

## Pengaturan Situs (branding, SEO & media sosial)

Halaman **Admin → Pengaturan** (`/admin/settings`) memungkinkan admin mengubah
identitas situs **tanpa menyentuh kode**. Perubahan langsung diterapkan ke
seluruh halaman publik & admin.

### Yang bisa diatur

| Kategori | Field |
|----------|-------|
| **Identitas & Branding** | Nama aplikasi, Tagline, Deskripsi, **Warna utama** (color picker), **Logo** (upload), **Favicon** (upload) |
| **SEO** | Kata kunci (keywords), **Gambar berbagi Open Graph** (upload) |
| **Media Sosial** | Facebook, Instagram, Twitter/X, YouTube, TikTok, LinkedIn |
| **Kontak** | Email, Telepon, Alamat |

### Cara kerja (arsitektur)

- **Penyimpanan**: tabel `settings` (key-value) — lihat
  `database/migrations/2026_06_21_000004_create_settings_table.php`.
- **Model**: `app/Models/Setting.php`
  - `Setting::map()` — seluruh setting digabung dengan **nilai default**
    (`Setting::DEFAULTS`) lalu di-cache. Aman saat tabel belum ada (mis. ketika
    `migrate`), karena akan mengembalikan default.
  - `Setting::get($key, $default)` — baca satu setting.
  - `Setting::put($key, $value)` — simpan + invalidasi cache otomatis.
- **Dibagikan ke frontend**: `HandleInertiaRequests::share()` menambahkan prop
  `settings` (dipakai komponen Vue & React) dan `View::share('siteSettings', …)`
  di `AppServiceProvider` (dipakai `<head>` Blade).
- **Upload gambar**: disk `uploads` (`config/filesystems.php`) menulis ke
  `public/uploads/branding/` sehingga langsung dapat diakses via URL `/uploads/...`
  tanpa symlink. File lama otomatis dihapus saat diganti.
- **Warna utama (theming)**: `App\Support\BrandPalette` membuat ramp warna
  (50–950) dari satu warna pilihan, lalu menimpa variabel `--color-emerald-*`
  Tailwind v4 via `<style>` di `<head>` (partial `partials/brand-style.blade.php`,
  disisipkan **setelah** `@vite`). Hasilnya **seluruh UI** (publik + admin) ikut
  berganti warna tanpa mengubah satu pun class. Jika warna = default emerald,
  override dilewati agar ramp asli Tailwind tetap utuh. Di panel admin ada
  **pratinjau langsung** (`resources/js/lib/brand-palette.ts`).
- **Controller & rute**: `App\Http\Controllers\Admin\SettingController`
  (`GET /admin/settings`, `POST /admin/settings`), dilindungi `auth` + `role:admin`.
- **Permission**: `manage-settings` (lihat `RolePermissionSeeder`).

### Menambah field setting baru

1. Tambahkan key + nilai default di `Setting::DEFAULTS`.
2. Tambahkan key ke `TEXT_KEYS` (teks) atau `FILE_KEYS` (gambar) di `SettingController`,
   dan aturan validasinya.
3. Tambahkan input pada `resources/js/admin/pages/settings/Edit.tsx`.
4. Pakai nilainya via prop `settings` (frontend) atau `$siteSettings` (Blade).

---

## SEO

Meta tag SEO dirender server-side di `resources/views/partials/head-meta.blade.php`
dari Pengaturan Situs, mencakup:

- `<title>` dinamis (`Nama Aplikasi | Tagline`)
- `meta name="description"` & `meta name="keywords"`
- `meta name="author"`, `meta name="robots"`, `meta name="theme-color"`
- `<link rel="canonical">`
- **Open Graph**: `og:site_name`, `og:title`, `og:description`, `og:type`,
  `og:url`, `og:locale`, `og:image`
- **Twitter Card**: `twitter:card`, `twitter:title`, `twitter:description`,
  `twitter:image`, `twitter:site`
- **Favicon** dinamis (fallback ke favicon bawaan bila belum di-upload)

Judul per-halaman tetap diatur lewat komponen `<Head>` Inertia di tiap page.

---

## RBAC (Spatie)

- Role: `admin`, `user`
- Permission: `manage-aksi`, `manage-artikel`, `manage-users`, `manage-settings`, `view-calculator`
- Definisi di `database/seeders/RolePermissionSeeder.php`
- Registrasi mandiri otomatis mendapat role `user`

## Struktur penting

```
app/Http/Controllers/                 # controller publik + Admin/
  Admin/SettingController.php          # CRUD pengaturan situs (branding/SEO/sosial)
app/Models/                           # User (HasRoles), Aksi, Artikel, Setting
app/Providers/AppServiceProvider.php  # View::share('siteSettings', …)
app/Providers/FortifyServiceProvider.php   # login username/email + view auth
app/Http/Middleware/HandleInertiaRequests.php  # share props + pilih root Vue/React
app/Http/Responses/                   # redirect login/register berbasis role
database/migrations/                  # users, aksi, artikel, permission, settings
database/seeders/                     # roles, akun, data contoh, setting default
resources/views/partials/head-meta.blade.php   # favicon + meta SEO dinamis
resources/js/public/                  # Vue (publik) — Navbar/Footer dinamis
resources/js/admin/                   # React (admin) — termasuk pages/settings
routes/web.php                        # rute publik + grup admin
config/filesystems.php                # disk "uploads" → public/uploads
```

## Perintah berguna

```bash
php artisan migrate:fresh --seed   # reset DB + data contoh + setting default
php artisan optimize:clear         # bersihkan cache config/route/view (+ cache setting)
npm run build                      # build aset produksi
npm run dev                        # Vite dev server (hot reload)
composer run lint                  # Laravel Pint (format PHP)
npm run format                     # Prettier (format JS/Vue/TS)
```

> Cache Pengaturan Situs otomatis di-flush saat setting disimpan. Bila perlu
> manual: `php artisan cache:clear`.

## Troubleshooting

- **Logo/favicon tidak muncul** → pastikan folder `public/uploads/` dapat ditulis
  dan jalankan ulang upload dari `/admin/settings`. File disimpan di
  `public/uploads/branding/`.
- **Setting tidak berubah** → jalankan `php artisan cache:clear` (cache store =
  `database`).
- **`npm run types:check` menampilkan error `import.meta`/`.vue`** → ini hanya
  keterbatasan tipe Vite/Vue, **bukan** error build. `npm run build` tetap sukses.
- **Halaman admin blank** → pastikan login sebagai role `admin` dan aset sudah
  di-build (`npm run build`) atau dev server (`npm run dev`) berjalan.
