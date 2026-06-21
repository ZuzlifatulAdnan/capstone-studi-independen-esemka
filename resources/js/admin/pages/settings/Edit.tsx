import { Head, useForm } from '@inertiajs/react';
import { Facebook, Image as ImageIcon, Instagram, Linkedin, Music2, Palette, Search, Share2, Sparkles, Youtube } from 'lucide-react';
import { type ChangeEvent, type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { brandPaletteCss } from '../../../lib/brand-palette';

type SettingsMap = Record<string, string | null>;

interface Props {
    settings: SettingsMap;
}

const COLOR_PRESETS = ['#059669', '#0d9488', '#16a34a', '#0ea5e9', '#2563eb', '#7c3aed', '#db2777', '#e11d48', '#ea580c', '#d97706'];

const inputClass =
    'w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200';

// Card section wrapper.
function Section({ title, description, icon, children }: { title: string; description: string; icon: ReactNode; children: ReactNode }) {
    return (
        <section className="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-start gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">{icon}</div>
                <div>
                    <h2 className="text-lg font-bold text-slate-900">{title}</h2>
                    <p className="text-sm text-slate-500">{description}</p>
                </div>
            </div>
            <div className="space-y-5">{children}</div>
        </section>
    );
}

export default function SettingsEdit({ settings }: Props) {
    const form = useForm<Record<string, string | File | null>>({
        app_name: settings.app_name ?? '',
        app_tagline: settings.app_tagline ?? '',
        app_description: settings.app_description ?? '',
        primary_color: settings.primary_color || '#059669',
        seo_keywords: settings.seo_keywords ?? '',
        social_facebook: settings.social_facebook ?? '',
        social_instagram: settings.social_instagram ?? '',
        social_twitter: settings.social_twitter ?? '',
        social_youtube: settings.social_youtube ?? '',
        social_tiktok: settings.social_tiktok ?? '',
        social_linkedin: settings.social_linkedin ?? '',
        contact_email: settings.contact_email ?? '',
        contact_phone: settings.contact_phone ?? '',
        contact_address: settings.contact_address ?? '',
        app_logo: null,
        app_favicon: null,
        seo_og_image: null,
    });

    // Live previews for newly-selected files (object URLs).
    const [previews, setPreviews] = useState<Record<string, string>>({});

    const onFile = (key: string) => (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        form.setData(key, file);
        setPreviews((p) => ({ ...p, [key]: file ? URL.createObjectURL(file) : '' }));
    };

    // Live-preview the primary colour by overriding the brand palette in <head>.
    const primaryColor = (form.data.primary_color as string) || '#059669';
    useEffect(() => {
        const id = 'brand-palette';
        let el = document.getElementById(id) as HTMLStyleElement | null;
        const created = !el;
        if (!el) {
            el = document.createElement('style');
            el.id = id;
            document.head.appendChild(el);
        }
        const original = el.textContent;
        el.textContent = brandPaletteCss(primaryColor);
        return () => {
            if (created) el?.remove();
            else if (el) el.textContent = original;
        };
    }, [primaryColor]);

    const submit = (e: FormEvent) => {
        e.preventDefault();
        form.post('/admin/settings', {
            forceFormData: true,
            preserveScroll: true,
            // Full reload so the server-rendered brand palette applies across the admin.
            onSuccess: () => window.location.reload(),
        });
    };

    const text = (key: string) => (settings[key] as string) ?? '';

    const socials: { key: string; label: string; placeholder: string; icon: ReactNode }[] = [
        { key: 'social_facebook', label: 'Facebook', placeholder: 'https://facebook.com/...', icon: <Facebook className="h-4 w-4" /> },
        { key: 'social_instagram', label: 'Instagram', placeholder: 'https://instagram.com/...', icon: <Instagram className="h-4 w-4" /> },
        { key: 'social_twitter', label: 'Twitter / X', placeholder: 'https://x.com/...', icon: <Share2 className="h-4 w-4" /> },
        { key: 'social_youtube', label: 'YouTube', placeholder: 'https://youtube.com/@...', icon: <Youtube className="h-4 w-4" /> },
        { key: 'social_tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@...', icon: <Music2 className="h-4 w-4" /> },
        { key: 'social_linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/company/...', icon: <Linkedin className="h-4 w-4" /> },
    ];

    // Reusable image upload row.
    const ImageField = ({ name, label, hint, rounded }: { name: string; label: string; hint: string; rounded?: boolean }) => {
        const current = previews[name] || text(name);
        return (
            <div>
                <label className="mb-1 block text-sm font-semibold text-slate-700">{label}</label>
                <div className="flex items-center gap-4">
                    <div className={`grid h-16 w-16 shrink-0 place-items-center overflow-hidden border border-slate-200 bg-slate-50 ${rounded ? 'rounded-full' : 'rounded-xl'}`}>
                        {current ? (
                            <img src={current} alt={label} className="h-full w-full object-contain" />
                        ) : (
                            <ImageIcon className="h-6 w-6 text-slate-300" />
                        )}
                    </div>
                    <div className="flex-1">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={onFile(name)}
                            className="block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-emerald-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-emerald-700 hover:file:bg-emerald-100"
                        />
                        <p className="mt-1 text-xs text-slate-400">{hint}</p>
                    </div>
                </div>
                {form.errors[name] && <p className="mt-1 text-sm text-red-600">{form.errors[name]}</p>}
            </div>
        );
    };

    return (
        <>
            <Head title="Pengaturan Situs" />

            <div className="mb-6">
                <h1 className="text-2xl font-bold text-slate-900">Pengaturan Situs</h1>
                <p className="mt-1 text-slate-500">Atur identitas, SEO, kontak, dan media sosial website Anda.</p>
            </div>

            <form onSubmit={submit} className="grid max-w-4xl gap-6">
                {/* Branding / identity */}
                <Section
                    title="Identitas & Branding"
                    description="Nama aplikasi, tagline, deskripsi, logo dan favicon."
                    icon={<Sparkles className="h-5 w-5" />}
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-sm font-semibold text-slate-700">Nama Aplikasi</label>
                            <input value={form.data.app_name as string} onChange={(e) => form.setData('app_name', e.target.value)} className={inputClass} />
                            {form.errors.app_name && <p className="mt-1 text-sm text-red-600">{form.errors.app_name}</p>}
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold text-slate-700">Tagline</label>
                            <input value={form.data.app_tagline as string} onChange={(e) => form.setData('app_tagline', e.target.value)} placeholder="Estimasi Emisi Karbon" className={inputClass} />
                            {form.errors.app_tagline && <p className="mt-1 text-sm text-red-600">{form.errors.app_tagline}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Deskripsi</label>
                        <textarea value={form.data.app_description as string} onChange={(e) => form.setData('app_description', e.target.value)} rows={3} className={inputClass} />
                        <p className="mt-1 text-xs text-slate-400">Dipakai pada footer dan sebagai meta description SEO.</p>
                        {form.errors.app_description && <p className="mt-1 text-sm text-red-600">{form.errors.app_description}</p>}
                    </div>

                    {/* Primary colour */}
                    <div>
                        <label className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <Palette className="h-4 w-4 text-emerald-600" />
                            Warna Utama (Primary)
                        </label>
                        <div className="flex flex-wrap items-center gap-3">
                            <input
                                type="color"
                                value={primaryColor}
                                onChange={(e) => form.setData('primary_color', e.target.value)}
                                className="h-11 w-14 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
                                aria-label="Pilih warna utama"
                            />
                            <input
                                value={primaryColor}
                                onChange={(e) => form.setData('primary_color', e.target.value)}
                                placeholder="#059669"
                                className={`${inputClass} max-w-[140px] font-mono uppercase`}
                            />
                            <div className="flex flex-wrap gap-2">
                                {COLOR_PRESETS.map((c) => (
                                    <button
                                        key={c}
                                        type="button"
                                        onClick={() => form.setData('primary_color', c)}
                                        title={c}
                                        aria-label={`Warna ${c}`}
                                        className={`h-8 w-8 rounded-full shadow ring-2 transition hover:scale-110 ${
                                            primaryColor.toLowerCase() === c ? 'ring-slate-900' : 'ring-white'
                                        }`}
                                        style={{ backgroundColor: c }}
                                    />
                                ))}
                            </div>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">Mengubah seluruh aksen tombol, tautan, dan ikon di situs (pratinjau langsung).</p>
                        {form.errors.primary_color && <p className="mt-1 text-sm text-red-600">{form.errors.primary_color}</p>}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <ImageField name="app_logo" label="Logo" hint="PNG/SVG/WebP transparan, maks 2MB." />
                        <ImageField name="app_favicon" label="Favicon" hint="PNG/ICO/SVG persegi, maks 1MB." rounded />
                    </div>
                </Section>

                {/* SEO */}
                <Section title="SEO" description="Optimasi mesin pencari & tampilan saat dibagikan." icon={<Search className="h-5 w-5" />}>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Kata Kunci (Keywords)</label>
                        <input value={form.data.seo_keywords as string} onChange={(e) => form.setData('seo_keywords', e.target.value)} placeholder="emisi karbon, kalkulator karbon, ..." className={inputClass} />
                        <p className="mt-1 text-xs text-slate-400">Pisahkan dengan koma.</p>
                        {form.errors.seo_keywords && <p className="mt-1 text-sm text-red-600">{form.errors.seo_keywords}</p>}
                    </div>
                    <ImageField name="seo_og_image" label="Gambar Berbagi (Open Graph)" hint="Tampil saat link dibagikan ke sosial media. Rasio 1.91:1 (mis. 1200×630), maks 4MB." />
                </Section>

                {/* Social media */}
                <Section title="Media Sosial" description="Tautan akun sosial media (tampil di footer)." icon={<Share2 className="h-5 w-5" />}>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {socials.map((s) => (
                            <div key={s.key}>
                                <label className="mb-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                    <span className="text-emerald-600">{s.icon}</span>
                                    {s.label}
                                </label>
                                <input value={form.data[s.key] as string} onChange={(e) => form.setData(s.key, e.target.value)} placeholder={s.placeholder} className={inputClass} />
                                {form.errors[s.key] && <p className="mt-1 text-sm text-red-600">{form.errors[s.key]}</p>}
                            </div>
                        ))}
                    </div>
                </Section>

                {/* Contact */}
                <Section title="Kontak" description="Informasi kontak yang ditampilkan di footer." icon={<ImageIcon className="h-5 w-5" />}>
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
                            <input type="email" value={form.data.contact_email as string} onChange={(e) => form.setData('contact_email', e.target.value)} placeholder="halo@esemka.test" className={inputClass} />
                            {form.errors.contact_email && <p className="mt-1 text-sm text-red-600">{form.errors.contact_email}</p>}
                        </div>
                        <div>
                            <label className="mb-1 block text-sm font-semibold text-slate-700">Telepon</label>
                            <input value={form.data.contact_phone as string} onChange={(e) => form.setData('contact_phone', e.target.value)} placeholder="+62 ..." className={inputClass} />
                            {form.errors.contact_phone && <p className="mt-1 text-sm text-red-600">{form.errors.contact_phone}</p>}
                        </div>
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Alamat</label>
                        <input value={form.data.contact_address as string} onChange={(e) => form.setData('contact_address', e.target.value)} placeholder="Kota, Provinsi" className={inputClass} />
                        {form.errors.contact_address && <p className="mt-1 text-sm text-red-600">{form.errors.contact_address}</p>}
                    </div>
                </Section>

                {/* Sticky save bar */}
                <div className="sticky bottom-4 z-10 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 px-6 py-4 shadow-lg backdrop-blur">
                    <p className="text-sm text-slate-500">Perubahan langsung diterapkan ke seluruh situs.</p>
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-lg bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                    >
                        {form.processing ? 'Menyimpan...' : 'Simpan Pengaturan'}
                    </button>
                </div>
            </form>
        </>
    );
}
