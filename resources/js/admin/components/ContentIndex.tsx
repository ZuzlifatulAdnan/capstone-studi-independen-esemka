import { Head, Link, router } from '@inertiajs/react';
import { ExternalLink, Pencil, Plus, Trash2 } from 'lucide-react';
import { formatDate } from '../../lib/format-date';

interface ContentItem {
    id: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

interface Props {
    resource: 'aksi' | 'artikel';
    label: string;
    items: ContentItem[];
}

export default function ContentIndex({ resource, label, items }: Props) {
    const destroy = (item: ContentItem) => {
        if (confirm(`Hapus "${item.title}"?`)) {
            router.delete(`/admin/${resource}/${item.id}`);
        }
    };

    return (
        <>
            <Head title={label} />
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">{label}</h1>
                    <p className="mt-1 text-slate-500">{items.length} data tersimpan.</p>
                </div>
                <Link
                    href={`/admin/${resource}/create`}
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                    <Plus className="h-4 w-4" />
                    Tambah {label}
                </Link>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-6 py-3 font-semibold">Gambar</th>
                            <th className="px-6 py-3 font-semibold">Judul</th>
                            <th className="hidden px-6 py-3 font-semibold md:table-cell">Tanggal</th>
                            <th className="px-6 py-3 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {items.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                                <td className="px-6 py-3">
                                    <img src={item.image} alt={item.title} className="h-12 w-16 rounded-lg object-cover" />
                                </td>
                                <td className="px-6 py-3">
                                    <p className="font-semibold text-slate-900">{item.title}</p>
                                    <p className="line-clamp-1 max-w-md text-slate-500">{item.deskripsi}</p>
                                </td>
                                <td className="hidden px-6 py-3 text-slate-500 md:table-cell">
                                    {formatDate(item.date, '-')}
                                </td>
                                <td className="px-6 py-3">
                                    <div className="flex items-center justify-end gap-2">
                                        {item.link && (
                                            <a
                                                href={item.link}
                                                target="_blank"
                                                className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                                                title="Buka link"
                                            >
                                                <ExternalLink className="h-4 w-4" />
                                            </a>
                                        )}
                                        <Link
                                            href={`/admin/${resource}/${item.id}/edit`}
                                            className="rounded-lg p-2 text-sky-500 hover:bg-sky-50"
                                            title="Edit"
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </Link>
                                        <button
                                            onClick={() => destroy(item)}
                                            className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                                            title="Hapus"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {!items.length && (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                                    Belum ada data. Klik "Tambah {label}" untuk membuat.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
