import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';

interface UserRow {
    id: number;
    name: string;
    username: string | null;
    email: string;
    role: string | null;
    created_at: string | null;
}

export default function UserIndex({ items }: { items: UserRow[] }) {
    const destroy = (user: UserRow) => {
        if (confirm(`Hapus pengguna "${user.name}"?`)) {
            router.delete(`/admin/user/${user.id}`);
        }
    };

    const roleBadge = (role: string | null) =>
        role === 'admin' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700';

    return (
        <>
            <Head title="Pengguna" />
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Pengguna</h1>
                    <p className="mt-1 text-slate-500">{items.length} pengguna terdaftar.</p>
                </div>
                <Link
                    href="/admin/user/create"
                    className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                >
                    <Plus className="h-4 w-4" />
                    Tambah Pengguna
                </Link>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-slate-500">
                        <tr>
                            <th className="px-6 py-3 font-semibold">Nama</th>
                            <th className="hidden px-6 py-3 font-semibold sm:table-cell">Username</th>
                            <th className="px-6 py-3 font-semibold">Email</th>
                            <th className="px-6 py-3 font-semibold">Role</th>
                            <th className="px-6 py-3 text-right font-semibold">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {items.map((user) => (
                            <tr key={user.id} className="hover:bg-slate-50">
                                <td className="px-6 py-3 font-semibold text-slate-900">{user.name}</td>
                                <td className="hidden px-6 py-3 text-slate-500 sm:table-cell">{user.username ?? '-'}</td>
                                <td className="px-6 py-3 text-slate-500">{user.email}</td>
                                <td className="px-6 py-3">
                                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${roleBadge(user.role)}`}>
                                        {user.role ?? 'tanpa role'}
                                    </span>
                                </td>
                                <td className="px-6 py-3">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link href={`/admin/user/${user.id}/edit`} className="rounded-lg p-2 text-sky-500 hover:bg-sky-50" title="Edit">
                                            <Pencil className="h-4 w-4" />
                                        </Link>
                                        <button onClick={() => destroy(user)} className="rounded-lg p-2 text-red-500 hover:bg-red-50" title="Hapus">
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {!items.length && (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                                    Belum ada pengguna.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </>
    );
}
