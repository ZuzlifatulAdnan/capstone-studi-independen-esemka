<?php

namespace Database\Seeders;

use App\Models\Aksi;
use App\Models\Artikel;
use App\Models\Setting;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Roles & permissions (RBAC).
        $this->call(RolePermissionSeeder::class);

        // 2. Admin account.
        $admin = User::updateOrCreate(
            ['email' => 'admin@esemka.test'],
            [
                'name' => 'Administrator EsEmKa',
                'username' => 'admin',
                'password' => 'password',
                'email_verified_at' => now(),
            ],
        );
        $admin->syncRoles('admin');

        // 3. A demo regular user.
        $user = User::updateOrCreate(
            ['email' => 'user@esemka.test'],
            [
                'name' => 'Warga EsEmKa',
                'username' => 'warga',
                'password' => 'password',
                'email_verified_at' => now(),
            ],
        );
        $user->syncRoles('user');

        // 4. Sample environmental actions (aksi).
        $aksi = [
            [
                'title' => 'Gerakan Tanam 1000 Pohon',
                'deskripsi' => 'Aksi penanaman pohon serentak untuk menyerap karbon dan menghijaukan kota.',
                'image' => 'https://picsum.photos/seed/aksi1/600/400',
                'date' => '2026-05-10',
                'link' => 'https://example.com/aksi/tanam-pohon',
            ],
            [
                'title' => 'Car Free Day Bersama Warga',
                'deskripsi' => 'Kurangi emisi kendaraan dengan berjalan kaki dan bersepeda setiap akhir pekan.',
                'image' => 'https://picsum.photos/seed/aksi2/600/400',
                'date' => '2026-05-18',
                'link' => 'https://example.com/aksi/car-free-day',
            ],
            [
                'title' => 'Bank Sampah Digital',
                'deskripsi' => 'Tukarkan sampah plastik menjadi saldo digital dan kurangi limbah karbon.',
                'image' => 'https://picsum.photos/seed/aksi3/600/400',
                'date' => '2026-06-01',
                'link' => 'https://example.com/aksi/bank-sampah',
            ],
            [
                'title' => 'Hemat Listrik Sejam',
                'deskripsi' => 'Matikan lampu dan alat elektronik selama satu jam untuk Bumi yang lebih sehat.',
                'image' => 'https://picsum.photos/seed/aksi4/600/400',
                'date' => '2026-06-12',
                'link' => 'https://example.com/aksi/earth-hour',
            ],
        ];

        foreach ($aksi as $row) {
            Aksi::create($row);
        }

        // 5. Sample articles (artikel).
        $artikel = [
            [
                'title' => 'Apa Itu Emisi Karbon dan Mengapa Penting?',
                'deskripsi' => 'Memahami emisi karbon, sumbernya, dan dampaknya terhadap perubahan iklim global.',
                'image' => 'https://picsum.photos/seed/art1/600/400',
                'date' => '2026-04-22',
                'link' => 'https://example.com/artikel/apa-itu-emisi-karbon',
            ],
            [
                'title' => 'Cara Mudah Mengurangi Jejak Karbon Harian',
                'deskripsi' => 'Langkah sederhana sehari-hari yang dapat menurunkan jejak karbon pribadimu.',
                'image' => 'https://picsum.photos/seed/art2/600/400',
                'date' => '2026-05-02',
                'link' => 'https://example.com/artikel/mengurangi-jejak-karbon',
            ],
            [
                'title' => 'Energi Terbarukan: Masa Depan Tanpa Emisi',
                'deskripsi' => 'Mengenal sumber energi terbarukan sebagai solusi mengurangi emisi karbon.',
                'image' => 'https://picsum.photos/seed/art3/600/400',
                'date' => '2026-05-20',
                'link' => 'https://example.com/artikel/energi-terbarukan',
            ],
        ];

        foreach ($artikel as $row) {
            Artikel::create($row);
        }

        // 6. Default site settings (branding, SEO, contact & social media).
        $settings = [
            'app_name' => 'EsEmKa',
            'app_tagline' => 'Estimasi Emisi Karbon',
            'app_description' => 'Estimasi Emisi Karbon — bersama mengurangi emisi CO₂ untuk masa depan yang lebih biru.',
            'primary_color' => '#059669',
            'seo_keywords' => 'emisi karbon, kalkulator karbon, jejak karbon, net zero, carbon footprint, lingkungan, keberlanjutan',
            'contact_email' => 'halo@esemka.test',
            'contact_phone' => '+62 812-0000-0000',
            'contact_address' => 'Bandung, Jawa Barat, Indonesia',
            'social_instagram' => 'https://instagram.com/esemka',
            'social_youtube' => 'https://youtube.com/@esemka',
        ];

        foreach ($settings as $key => $value) {
            Setting::put($key, $value);
        }
    }
}
