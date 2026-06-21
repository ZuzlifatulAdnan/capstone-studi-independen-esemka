<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Artikel;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ArtikelController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('artikel/Index', [
            'items' => Artikel::latest('id')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('artikel/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        Artikel::create($this->validateData($request));

        return redirect()->route('admin.artikel.index')->with('success', 'Artikel berhasil ditambahkan.');
    }

    public function edit(Artikel $artikel): Response
    {
        return Inertia::render('artikel/Edit', [
            'item' => $artikel,
        ]);
    }

    public function update(Request $request, Artikel $artikel): RedirectResponse
    {
        $artikel->update($this->validateData($request));

        return redirect()->route('admin.artikel.index')->with('success', 'Artikel berhasil diperbarui.');
    }

    public function destroy(Artikel $artikel): RedirectResponse
    {
        $artikel->delete();

        return redirect()->route('admin.artikel.index')->with('success', 'Artikel berhasil dihapus.');
    }

    /**
     * @return array<string, mixed>
     */
    private function validateData(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'deskripsi' => ['required', 'string'],
            'image' => ['required', 'string', 'max:2048'],
            'date' => ['nullable', 'date'],
            'link' => ['nullable', 'string', 'max:2048'],
        ]);
    }
}
