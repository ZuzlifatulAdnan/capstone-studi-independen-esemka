<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Aksi;
use App\Models\Artikel;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Dashboard', [
            'stats' => [
                'users' => User::count(),
                'aksi' => Aksi::count(),
                'artikel' => Artikel::count(),
            ],
            'recentAksi' => Aksi::latest('id')->take(5)->get(['id', 'title', 'date']),
            'recentArtikel' => Artikel::latest('id')->take(5)->get(['id', 'title', 'date']),
        ]);
    }
}
