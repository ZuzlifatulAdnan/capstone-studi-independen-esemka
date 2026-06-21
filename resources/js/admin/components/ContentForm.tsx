import { Link, useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';

export interface ContentItem {
    id?: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

interface Props {
    resource: 'aksi' | 'artikel';
    label: string;
    item?: ContentItem;
}

export default function ContentForm({ resource, label, item }: Props) {
    const isEdit = Boolean(item?.id);

    const form = useForm({
        title: item?.title ?? '',
        deskripsi: item?.deskripsi ?? '',
        image: item?.image ?? '',
        date: item?.date ? item.date.substring(0, 10) : '',
        link: item?.link ?? '',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit && item?.id) {
            form.put(`/admin/${resource}/${item.id}`);
        } else {
            form.post(`/admin/${resource}`);
        }
    };

    const inputClass =
        'w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200';

    return (
        <div className="max-w-3xl">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">
                    {isEdit ? 'Edit' : 'Tambah'} {label}
                </h1>
                <Link href={`/admin/${resource}`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                    ← Kembali
                </Link>
            </div>

            <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-8 shadow-sm">
                <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">Judul</label>
                    <input value={form.data.title} onChange={(e) => form.setData('title', e.target.value)} className={inputClass} />
                    {form.errors.title && <p className="mt-1 text-sm text-red-600">{form.errors.title}</p>}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">Deskripsi</label>
                    <textarea
                        value={form.data.deskripsi}
                        onChange={(e) => form.setData('deskripsi', e.target.value)}
                        rows={4}
                        className={inputClass}
                    />
                    {form.errors.deskripsi && <p className="mt-1 text-sm text-red-600">{form.errors.deskripsi}</p>}
                </div>

                <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">URL Gambar</label>
                    <input
                        value={form.data.image}
                        onChange={(e) => form.setData('image', e.target.value)}
                        placeholder="https://..."
                        className={inputClass}
                    />
                    {form.errors.image && <p className="mt-1 text-sm text-red-600">{form.errors.image}</p>}
                    {form.data.image && (
                        <img src={form.data.image} alt="preview" className="mt-3 h-32 w-full max-w-xs rounded-lg object-cover" />
                    )}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Tanggal</label>
                        <input type="date" value={form.data.date} onChange={(e) => form.setData('date', e.target.value)} className={inputClass} />
                        {form.errors.date && <p className="mt-1 text-sm text-red-600">{form.errors.date}</p>}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Link</label>
                        <input
                            value={form.data.link}
                            onChange={(e) => form.setData('link', e.target.value)}
                            placeholder="https://..."
                            className={inputClass}
                        />
                        {form.errors.link && <p className="mt-1 text-sm text-red-600">{form.errors.link}</p>}
                    </div>
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={form.processing}
                        className="rounded-lg bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                    >
                        {form.processing ? 'Menyimpan...' : 'Simpan'}
                    </button>
                    <Link href={`/admin/${resource}`} className="rounded-lg border border-slate-300 px-6 py-2.5 font-semibold text-slate-600 hover:bg-slate-50">
                        Batal
                    </Link>
                </div>
            </form>
        </div>
    );
}
