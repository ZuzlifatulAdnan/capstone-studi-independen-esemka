<?php

namespace App\Http\Controllers;

use App\Models\Artikel;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Home', [
            'latestArticles' => Artikel::query()
                ->latest('id')
                ->take(3)
                ->get(['id', 'title', 'deskripsi', 'image', 'date', 'link']),
        ]);
    }
}
