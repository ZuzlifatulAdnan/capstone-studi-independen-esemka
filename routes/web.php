<?php

use App\Http\Controllers\AboutController;
use App\Http\Controllers\Admin\AksiController as AdminAksiController;
use App\Http\Controllers\Admin\ArtikelController as AdminArtikelController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\SettingController as AdminSettingController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\AksiController;
use App\Http\Controllers\ArtikelController;
use App\Http\Controllers\CalculatorController;
use App\Http\Controllers\HomeController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Public site (rendered with Vue via Inertia)
|--------------------------------------------------------------------------
*/
Route::get('/', [HomeController::class, 'index'])->name('home');
Route::get('/about', [AboutController::class, 'index'])->name('about');
Route::get('/artikel', [ArtikelController::class, 'index'])->name('artikel');
Route::get('/aksi', [AksiController::class, 'index'])->name('aksi');

// Carbon calculator — only available to authenticated users (like the original app).
Route::middleware('auth')->group(function () {
    Route::get('/kalkulator', [CalculatorController::class, 'index'])->name('calculator');
    Route::post('/kalkulator', [CalculatorController::class, 'calculate'])->name('calculator.calculate');
});

/*
|--------------------------------------------------------------------------
| Admin panel (rendered with React via Inertia) — RBAC protected
|--------------------------------------------------------------------------
*/
Route::prefix('admin')
    ->name('admin.')
    ->middleware(['auth', 'role:admin'])
    ->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        Route::resource('aksi', AdminAksiController::class)->except('show');
        Route::resource('artikel', AdminArtikelController::class)->except('show');
        Route::resource('user', AdminUserController::class)->except('show');

        // Site settings — branding, SEO, contact & social media.
        Route::get('settings', [AdminSettingController::class, 'edit'])->name('settings.edit');
        Route::post('settings', [AdminSettingController::class, 'update'])->name('settings.update');
    });
