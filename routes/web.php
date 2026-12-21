<?php

use App\Http\Controllers\Admin\CertificationController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\ProfileSettingController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PortfolioController::class, 'index'])->name('home');
Route::get('/projects/{project:slug}', [PortfolioController::class, 'show'])->name('projects.show');
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:contact')
    ->name('contact.store');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('admin')->name('admin.')->group(function () {
        Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
        Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
        Route::put('/projects/{project:slug}', [ProjectController::class, 'update'])->name('projects.update');
        Route::delete('/projects/{project:slug}', [ProjectController::class, 'destroy'])->name('projects.destroy');

        Route::get('/certifications', [CertificationController::class, 'index'])->name('certifications.index');
        Route::post('/certifications', [CertificationController::class, 'store'])->name('certifications.store');
        Route::put('/certifications/{certification}', [CertificationController::class, 'update'])->name('certifications.update');
        Route::delete('/certifications/{certification}', [CertificationController::class, 'destroy'])->name('certifications.destroy');

        Route::get('/messages', [ContactMessageController::class, 'index'])->name('messages.index');
        Route::patch('/messages/{contactMessage}', [ContactMessageController::class, 'update'])->name('messages.update');
        Route::delete('/messages/{contactMessage}', [ContactMessageController::class, 'destroy'])->name('messages.destroy');

        Route::get('/portfolio-profile', [ProfileSettingController::class, 'edit'])->name('portfolio-profile.edit');
        Route::put('/portfolio-profile', [ProfileSettingController::class, 'update'])->name('portfolio-profile.update');
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
