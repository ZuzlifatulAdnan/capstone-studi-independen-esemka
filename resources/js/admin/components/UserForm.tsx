import { Link, useForm } from '@inertiajs/react';
import { type FormEvent } from 'react';

export interface UserItem {
    id?: number;
    name: string;
    username: string | null;
    email: string;
    role: string | null;
}

interface Props {
    item?: UserItem;
    roles: string[];
}

export default function UserForm({ item, roles }: Props) {
    const isEdit = Boolean(item?.id);

    const form = useForm({
        name: item?.name ?? '',
        username: item?.username ?? '',
        email: item?.email ?? '',
        password: '',
        role: item?.role ?? roles[0] ?? 'user',
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit && item?.id) {
            form.put(`/admin/user/${item.id}`);
        } else {
            form.post('/admin/user');
        }
    };

    const inputClass =
        'w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200';

    return (
        <div className="max-w-2xl">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold text-slate-900">{isEdit ? 'Edit' : 'Tambah'} Pengguna</h1>
                <Link href="/admin/user" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                    ← Kembali
                </Link>
            </div>

            <form onSubmit={submit} className="space-y-5 rounded-2xl bg-white p-8 shadow-sm">
                <div>
                    <label className="mb-1 block text-sm font-semibold text-slate-700">Nama</label>
                    <input value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} className={inputClass} />
                    {form.errors.name && <p className="mt-1 text-sm text-red-600">{form.errors.name}</p>}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Username</label>
                        <input value={form.data.username} onChange={(e) => form.setData('username', e.target.value)} className={inputClass} />
                        {form.errors.username && <p className="mt-1 text-sm text-red-600">{form.errors.username}</p>}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Email</label>
                        <input type="email" value={form.data.email} onChange={(e) => form.setData('email', e.target.value)} className={inputClass} />
                        {form.errors.email && <p className="mt-1 text-sm text-red-600">{form.errors.email}</p>}
                    </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">
                            Password {isEdit && <span className="font-normal text-slate-400">(kosongkan jika tidak diubah)</span>}
                        </label>
                        <input type="password" value={form.data.password} onChange={(e) => form.setData('password', e.target.value)} className={inputClass} />
                        {form.errors.password && <p className="mt-1 text-sm text-red-600">{form.errors.password}</p>}
                    </div>
                    <div>
                        <label className="mb-1 block text-sm font-semibold text-slate-700">Role</label>
                        <select value={form.data.role} onChange={(e) => form.setData('role', e.target.value)} className={inputClass}>
                            {roles.map((role) => (
                                <option key={role} value={role}>
                                    {role}
                                </option>
                            ))}
                        </select>
                        {form.errors.role && <p className="mt-1 text-sm text-red-600">{form.errors.role}</p>}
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
                    <Link href="/admin/user" className="rounded-lg border border-slate-300 px-6 py-2.5 font-semibold text-slate-600 hover:bg-slate-50">
                        Batal
                    </Link>
                </div>
            </form>
        </div>
    );
}
