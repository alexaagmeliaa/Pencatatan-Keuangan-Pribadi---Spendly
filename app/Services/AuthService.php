<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;
use Laravel\Sanctum\PersonalAccessToken;

class AuthService
{
    /**
     * Registrasi user baru.
     */
    public function register(array $data): array
    {
        $otp = (string) rand(100000, 999999);
        
        $user = User::create([
            'name'           => $data['name'],
            'email'          => $data['email'],
            'password'       => Hash::make($data['password']),
            'otp'            => $otp,
            'otp_expires_at' => now()->addMinutes(15),
        ]);

        // Kirim Email (Opsional: Gunakan Queue untuk performa)
        try {
            \Illuminate\Support\Facades\Mail::to($user->email)->send(new \App\Mail\VerifyEmailOTP($otp));
        } catch (\Exception $e) {
            \Illuminate\Support\Facades\Log::error('Mail Error: ' . $e->getMessage());
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return compact('user', 'token');
    }

    /**
     * Verifikasi kode OTP.
     */
    public function verifyOtp(User $user, string $otp): bool
    {
        if ($user->otp === $otp && $user->otp_expires_at->isFuture()) {
            $user->update([
                'email_verified_at' => now(),
                'otp'               => null,
                'otp_expires_at'    => null,
            ]);
            return true;
        }

        return false;
    }

    /**
     * Kirim ulang kode OTP.
     */
    public function resendOtp(User $user): void
    {
        $otp = (string) rand(100000, 999999);
        
        $user->update([
            'otp'            => $otp,
            'otp_expires_at' => now()->addMinutes(15),
        ]);

        \Illuminate\Support\Facades\Mail::to($user->email)->send(new \App\Mail\VerifyEmailOTP($otp));
    }

    /**
     * Login dan buat token baru.
     */
    public function login(array $credentials): array
    {
        $user = User::where('email', $credentials['email'])->first();

        if (!$user || !Hash::check($credentials['password'], $user->password)) {
            return ['error' => 'Email atau password salah.'];
        }

        // Hapus token lama (opsional: satu device = satu token)
        $user->tokens()->delete();

        $token = $user->createToken('auth_token')->plainTextToken;

        return compact('user', 'token');
    }

    /**
     * Logout — hapus token aktif.
     */
    public function logout(User $user): void
    {
        $user->currentAccessToken()->delete();
    }

    /**
     * Update profil user termasuk upload avatar.
     */
    public function updateProfile(User $user, array $data): User
    {
        // Upload avatar baru jika ada
        if (!empty($data['avatar'])) {
            if ($user->avatar) {
                Storage::disk('public')->delete($user->avatar);
            }
            $data['avatar'] = $data['avatar']->store('avatars', 'public');
        }

        // Hash password baru jika diisi
        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);

        return $user->fresh();
    }

    /**
     * Reset seluruh data user.
     */
    public function resetData(User $user): void
    {
        // Hapus history tabungan (menggunakan Query Builder agar lebih cepat)
        $targetIds = $user->savingTargets()->pluck('id');
        \App\Models\SavingHistory::whereIn('saving_target_id', $targetIds)->delete();

        // Hapus dari relasi (forceDelete untuk mengabaikan soft-deletes jika ada)
        $user->savingTargets()->forceDelete();
        $user->schedules()->forceDelete();
        $user->transactions()->forceDelete();
    }
}
