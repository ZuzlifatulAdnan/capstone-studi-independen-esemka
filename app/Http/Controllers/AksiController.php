<?php

namespace App\Http\Controllers;

use App\Models\Aksi;
use App\Models\Artikel;
use Inertia\Inertia;
use Inertia\Response;

class AksiController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Aksi', [
            'aksi' => Aksi::query()
                ->latest('id')
                ->get(['id', 'title', 'deskripsi', 'image', 'date', 'link']),
            'articles' => Artikel::query()
                ->latest('id')
                ->take(4)
                ->get(['id', 'title', 'deskripsi', 'image', 'date', 'link']),
        ]);
    }
}
