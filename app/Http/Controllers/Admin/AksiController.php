<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Aksi;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AksiController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('aksi/Index', [
            'items' => Aksi::latest('id')->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('aksi/Create');
    }

    public function store(Request $request): RedirectResponse
    {
        Aksi::create($this->validateData($request));

        return redirect()->route('admin.aksi.index')->with('success', 'Aksi berhasil ditambahkan.');
    }

    public function edit(Aksi $aksi): Response
    {
        return Inertia::render('aksi/Edit', [
            'item' => $aksi,
        ]);
    }

    public function update(Request $request, Aksi $aksi): RedirectResponse
    {
        $aksi->update($this->validateData($request));

        return redirect()->route('admin.aksi.index')->with('success', 'Aksi berhasil diperbarui.');
    }

    public function destroy(Aksi $aksi): RedirectResponse
    {
        $aksi->delete();

        return redirect()->route('admin.aksi.index')->with('success', 'Aksi berhasil dihapus.');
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
