<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('About', [
            'team' => [
                ['name' => 'Zuzlifatul Adnan', 'role' => 'Project Lead', 'photo' => 'https://i.pravatar.cc/300?img=11'],
                ['name' => 'Febryan Luther Barahama', 'role' => 'Backend Developer', 'photo' => 'https://i.pravatar.cc/300?img=12'],
                ['name' => 'Sany Santiastry', 'role' => 'UI/UX Designer', 'photo' => 'https://i.pravatar.cc/300?img=13'],
                ['name' => 'Dwiki Febriyanto', 'role' => 'Frontend Developer', 'photo' => 'https://i.pravatar.cc/300?img=14'],
            ],
        ]);
    }
}
