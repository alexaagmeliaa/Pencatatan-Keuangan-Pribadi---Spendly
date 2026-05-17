<?php

namespace App\Http\Controllers;

use App\Http\Requests\LoginRequest;
use App\Http\Requests\RegisterRequest;
use App\Http\Requests\UpdateProfileRequest;
use App\Http\Resources\UserResource;
use App\Services\AuthService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class AuthController extends Controller
{
    public function __construct(protected AuthService $authService) {}

    public function register(RegisterRequest $request)
    {
        try {
            $result = $this->authService->register($request->validated());
            
            return $this->successResponse([
                'user'  => new UserResource($result['user']),
                'token' => $result['token'],
            ], 'Registrasi berhasil.', 201);
        } catch (\Exception $e) {
            Log::error('Register error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat registrasi.', 500);
        }
    }

    public function login(LoginRequest $request)
    {
        try {
            $result = $this->authService->login($request->validated());

            if (isset($result['error'])) {
                return $this->errorResponse($result['error'], 401);
            }

            $user = $result['user'];
            $token = $result['token'];

            if ($user->email_verified_at === null) {
                return $this->errorResponse('Email Anda belum terverifikasi.', 403, [
                    'user'  => new UserResource($user),
                    'token' => $token,
                ]);
            }

            return $this->successResponse([
                'user'  => new UserResource($result['user']),
                'token' => $result['token'],
            ], 'Login berhasil.');
        } catch (\Exception $e) {
            Log::error('Login error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat login.', 500);
        }
    }

    public function logout(Request $request)
    {
        try {
            $this->authService->logout($request->user());
            return $this->successResponse(null, 'Logout berhasil.');
        } catch (\Exception $e) {
            Log::error('Logout error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat logout.', 500);
        }
    }

    public function profile(Request $request)
    {
        return $this->successResponse(new UserResource($request->user()), 'Data profil berhasil diambil.');
    }

    public function updateProfile(UpdateProfileRequest $request)
    {
        try {
            $user = $this->authService->updateProfile($request->user(), $request->validated());
            return $this->successResponse(new UserResource($user), 'Profil berhasil diperbarui.');
        } catch (\Exception $e) {
            Log::error('Update profile error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat memperbarui profil.', 500);
        }
    }

    public function resetData(Request $request)
    {
        try {
            $this->authService->resetData($request->user());
            return $this->successResponse(null, 'Data berhasil direset.');
        } catch (\Exception $e) {
            Log::error('Reset data error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat mereset data.', 500);
        }
    }

    public function verifyOtp(Request $request)
    {
        $request->validate(['otp' => 'required|string|size:6']);

        try {
            $success = $this->authService->verifyOtp($request->user(), $request->otp);

            if (!$success) {
                return $this->errorResponse('Kode OTP salah atau sudah kedaluwarsa.', 422);
            }

            return $this->successResponse(new UserResource($request->user()), 'Email berhasil diverifikasi.');
        } catch (\Exception $e) {
            Log::error('Verify OTP error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat verifikasi OTP.', 500);
        }
    }

    public function resendOtp(Request $request)
    {
        try {
            $this->authService->resendOtp($request->user());
            return $this->successResponse(null, 'Kode OTP baru telah dikirim ke email Anda.');
        } catch (\Exception $e) {
            Log::error('Resend OTP error: ' . $e->getMessage());
            return $this->errorResponse('Terjadi kesalahan saat mengirim ulang OTP.', 500);
        }
    }
}
