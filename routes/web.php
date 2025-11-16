<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Landing Page (sin layout)
Route::get('/', function () {
    return Inertia::render('Landing');
})->name('landing');

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard/Dashboard');
})->name('dashboard');

Route::get('/compras', function () {
    return Inertia::render('Compras/Compras');
})->name('compras');

// CRM (con layout - requiere auth)
// Route::middleware(['auth'])->group(function () {
//     // Route::get('/dashboard', function () {
//     //     return Inertia::render('Dashboard');
//     // })->name('dashboard');
    
//     // ... más rutas del CRM
// });
Route::get('/dashboard-preview', function () {
    return Inertia::render('Dashboard', [
        'auth' => [
            'user' => [
                'id' => 1,
                'name' => 'Miguel',
                'role' => 'gerente',
                'roles' => [['name' => 'gerente']],
                'is_sales_partner' => false,
            ],
        ],
        'customerBranding' => [
            'company_logo_url' => null,
            'theme_colors' => [
                'light' => [
                    'sidebar_primary' => '#2a2a2a',
                    'sidebar_secondary' => '#f97316',
                    'sidebar_accent' => '#ffffff',
                ],
                'dark' => [
                    'sidebar_primary' => '#0f172a',
                    'sidebar_secondary' => '#1e293b',
                    'sidebar_accent' => '#f97316',
                ],
            ],
        ],
        'sidebarOpen' => true,
    ]);
})->name('dashboard.preview');