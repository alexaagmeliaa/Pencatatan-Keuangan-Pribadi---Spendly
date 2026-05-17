<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\Category;
use App\Models\Transaction;
use App\Models\SavingTarget;
use App\Models\Schedule;
use App\Models\SavingHistory;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class AlexaSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Buat User Alexa
        $user = User::firstOrCreate(
            ['email' => 'alexa@test.com'],
            [
                'name' => 'Alexa Smith',
                'password' => Hash::make('admin123'),
                'currency' => 'IDR',
                'phone' => '+628123456789',
                'birth_date' => '1995-05-20',
                'email_verified_at' => now(),
            ]
        );

        // 2. Buat Dummy Transaksi jika belum ada banyak transaksi
        if ($user->transactions()->count() < 5) {
            $categories = Category::all();

            if ($categories->isEmpty()) {
                $this->call(CategorySeeder::class);
                $categories = Category::all();
            }

            // Pemasukan: Gaji
            $gajiCat = Category::where('name', 'Gaji')->first();
            Transaction::create([
                'user_id' => $user->id,
                'category_id' => $gajiCat->id ?? null,
                'type' => 'pemasukan',
                'amount' => 15000000,
                'date' => Carbon::now()->startOfMonth()->format('Y-m-d'),
                'description' => 'Gaji Bulan Ini',
                'notes' => 'Alhamdulillah gajian',
            ]);

            // Pengeluaran: Makan
            $makanCat = Category::where('name', 'Makan')->first();
            Transaction::create([
                'user_id' => $user->id,
                'category_id' => $makanCat->id ?? null,
                'type' => 'pengeluaran',
                'amount' => 50000,
                'date' => Carbon::now()->format('Y-m-d'),
                'description' => 'Makan Siang Bakso',
                'notes' => 'Enak banget baksonya',
            ]);

            // Pengeluaran: Belanja
            $belanjaCat = Category::where('name', 'Belanja')->first();
            Transaction::create([
                'user_id' => $user->id,
                'category_id' => $belanjaCat->id ?? null,
                'type' => 'pengeluaran',
                'amount' => 250000,
                'date' => Carbon::now()->subDays(2)->format('Y-m-d'),
                'description' => 'Belanja Bulanan di Superindo',
            ]);

            // Pengeluaran: Transport
            $transportCat = Category::where('name', 'Transport')->first();
            Transaction::create([
                'user_id' => $user->id,
                'category_id' => $transportCat->id ?? null,
                'type' => 'pengeluaran',
                'amount' => 15000,
                'date' => Carbon::now()->subDays(1)->format('Y-m-d'),
                'description' => 'Gojek ke Kantor',
            ]);
        }

        // 3. Buat Dummy Target Tabungan
        if ($user->savingTargets()->count() === 0) {
            $target1 = SavingTarget::create([
                'user_id' => $user->id,
                'name' => 'Beli iPhone 16 Pro',
                'target_amount' => 20000000,
                'saved_amount' => 5000000,
                'deadline' => Carbon::now()->addMonths(6)->format('Y-m-d'),
                'icon' => '📱',
                'color' => '#7b5ce6',
                'status' => 'aktif',
            ]);

            SavingHistory::create([
                'saving_target_id' => $target1->id,
                'amount' => 5000000,
                'date' => Carbon::now()->subMonth()->format('Y-m-d'),
            ]);

            SavingTarget::create([
                'user_id' => $user->id,
                'name' => 'Liburan ke Jepang',
                'target_amount' => 30000000,
                'saved_amount' => 10000000,
                'deadline' => Carbon::now()->addYear()->format('Y-m-d'),
                'icon' => '⛩️',
                'color' => '#f72d73',
                'status' => 'aktif',
            ]);
        }

        // 4. Buat Dummy Jadwal Keuangan
        if ($user->schedules()->count() === 0) {
            $listrikCat = Category::where('name', 'Tagihan')->first();
            Schedule::create([
                'user_id' => $user->id,
                'category_id' => $listrikCat->id ?? null,
                'title' => 'Bayar Listrik',
                'type' => 'pengeluaran',
                'amount' => 500000,
                'date' => Carbon::now()->addDays(5)->format('Y-m-d'),
                'time' => '10:00',
                'repeat' => 'monthly',
                'status' => 'Mendatang',
            ]);

            $wifiCat = Category::where('name', 'Tagihan')->first();
            Schedule::create([
                'user_id' => $user->id,
                'category_id' => $wifiCat->id ?? null,
                'title' => 'Bayar WiFi',
                'type' => 'pengeluaran',
                'amount' => 350000,
                'date' => Carbon::now()->addDays(10)->format('Y-m-d'),
                'time' => '09:00',
                'repeat' => 'monthly',
                'status' => 'Mendatang',
            ]);

            $gajiCat = Category::where('name', 'Gaji')->first();
            Schedule::create([
                'user_id' => $user->id,
                'category_id' => $gajiCat->id ?? null,
                'title' => 'Gajian Bulanan',
                'type' => 'pemasukan',
                'amount' => 15000000,
                'date' => Carbon::now()->addDays(20)->format('Y-m-d'),
                'time' => '00:00',
                'repeat' => 'monthly',
                'status' => 'Mendatang',
            ]);
        }
    }
}
