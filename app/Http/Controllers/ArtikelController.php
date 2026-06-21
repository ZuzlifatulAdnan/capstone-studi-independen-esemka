<?php

namespace App\Http\Controllers;

use App\Models\Artikel;
use Inertia\Inertia;
use Inertia\Response;

class ArtikelController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Articles', [
            'articles' => Artikel::query()
                ->latest('id')
                ->get(['id', 'title', 'deskripsi', 'image', 'date', 'link']),
        ]);
    }
}
