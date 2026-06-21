<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    /**
     * Editable text-based settings.
     *
     * @var list<string>
     */
    private const TEXT_KEYS = [
        'app_name', 'app_tagline', 'app_description',
        'primary_color',
        'seo_keywords',
        'social_facebook', 'social_instagram', 'social_twitter',
        'social_youtube', 'social_tiktok', 'social_linkedin',
        'contact_email', 'contact_phone', 'contact_address',
    ];

    /**
     * Editable image settings (stored on the "uploads" disk).
     *
     * @var list<string>
     */
    private const FILE_KEYS = ['app_logo', 'app_favicon', 'seo_og_image'];

    public function edit(): Response
    {
        // The settings map is already shared globally via HandleInertiaRequests,
        // but we pass it explicitly so the page is self-contained.
        return Inertia::render('settings/Edit', [
            'settings' => Setting::map(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'app_name' => ['required', 'string', 'max:255'],
            'app_tagline' => ['nullable', 'string', 'max:255'],
            'app_description' => ['nullable', 'string', 'max:1000'],

            'primary_color' => ['nullable', 'regex:/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/'],

            'seo_keywords' => ['nullable', 'string', 'max:500'],

            'social_facebook' => ['nullable', 'url', 'max:255'],
            'social_instagram' => ['nullable', 'url', 'max:255'],
            'social_twitter' => ['nullable', 'url', 'max:255'],
            'social_youtube' => ['nullable', 'url', 'max:255'],
            'social_tiktok' => ['nullable', 'url', 'max:255'],
            'social_linkedin' => ['nullable', 'url', 'max:255'],

            'contact_email' => ['nullable', 'email', 'max:255'],
            'contact_phone' => ['nullable', 'string', 'max:50'],
            'contact_address' => ['nullable', 'string', 'max:255'],

            'app_logo' => ['nullable', 'file', 'mimes:png,jpg,jpeg,svg,webp', 'max:2048'],
            'app_favicon' => ['nullable', 'file', 'mimes:png,ico,svg,webp', 'max:1024'],
            'seo_og_image' => ['nullable', 'file', 'mimes:png,jpg,jpeg,webp', 'max:4096'],
        ]);

        // Persist the text fields.
        foreach (self::TEXT_KEYS as $key) {
            Setting::put($key, $data[$key] ?? '');
        }

        // Persist any uploaded images (keeping the previous value when none sent).
        foreach (self::FILE_KEYS as $key) {
            if ($request->hasFile($key)) {
                $path = $this->storeImage($request->file($key), $key);
                $this->deleteOld((string) Setting::get($key, ''));
                Setting::put($key, $path);
            }

            // Allow clearing an image via a "remove_<key>" flag from the form.
            if ($request->boolean('remove_'.$key) && ! $request->hasFile($key)) {
                $this->deleteOld((string) Setting::get($key, ''));
                Setting::put($key, '');
            }
        }

        return redirect()
            ->route('admin.settings.edit')
            ->with('success', 'Pengaturan situs berhasil disimpan.');
    }

    /**
     * Store an uploaded image on the public "uploads" disk and return its web path.
     */
    private function storeImage(UploadedFile $file, string $key): string
    {
        $name = $key.'-'.Str::random(8).'.'.$file->getClientOriginalExtension();
        $file->storeAs('branding', $name, 'uploads');

        return '/uploads/branding/'.$name;
    }

    /**
     * Remove a previously uploaded image from disk (best-effort).
     */
    private function deleteOld(string $current): void
    {
        if ($current === '' || ! Str::startsWith($current, '/uploads/')) {
            return;
        }

        Storage::disk('uploads')->delete(Str::after($current, '/uploads/'));
    }
}
