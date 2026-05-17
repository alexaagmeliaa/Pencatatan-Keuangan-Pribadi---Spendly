<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\SavingTargetController;
use App\Http\Controllers\ScheduleController;
use App\Http\Controllers\TransactionController;
use Illuminate\Support\Facades\Route;

Route::get('/test', function () {
    return response()->json([
        'status' => 'success',
        'message' => 'Spendly API is running!',
        'environment' => app()->environment(),
        'timestamp' => now()
    ]);
});

// ─── AUTHENTICATION (PUBLIC) ──────────────────────────────────────────
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ─── PROTECTED ROUTES ─────────────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/profile', [AuthController::class, 'profile']);
    Route::post('/profile', [AuthController::class, 'updateProfile']);
    Route::post('/profile/reset-data', [AuthController::class, 'resetData']);
    Route::post('/verify-otp', [AuthController::class, 'verifyOtp']);
    Route::post('/resend-otp', [AuthController::class, 'resendOtp']);

    // Categories
    Route::get('/categories', [CategoryController::class, 'index']);

    // Transactions
    Route::get('/transactions/summary', [TransactionController::class, 'summary']);
    Route::get('/transactions/analysis', [TransactionController::class, 'analysis']);
    Route::match(['post', 'put'], '/transactions/{transaction}', [TransactionController::class, 'update']);
    Route::apiResource('transactions', TransactionController::class)->except(['update']);

    // Saving Targets
    Route::get('/saving-targets/{savingTarget}/history', [SavingTargetController::class, 'history']);
    Route::apiResource('saving-targets', SavingTargetController::class);

    // Schedules
    Route::apiResource('schedules', ScheduleController::class);

    Route::post('/saving-targets/{savingTarget}/add', [SavingTargetController::class, 'addAmount']);
});
