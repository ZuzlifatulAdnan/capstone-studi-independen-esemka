import { Head, Link } from '@inertiajs/react';
import { Megaphone, Newspaper, Users } from 'lucide-react';
import { formatDate } from '../../lib/format-date';

interface RecentItem {
    id: number;
    title: string;
    date: string | null;
}

interface Props {
    stats: { users: number; aksi: number; artikel: number };
    recentAksi: RecentItem[];
    recentArtikel: RecentItem[];
}

export default function Dashboard({ stats, recentAksi, recentArtikel }: Props) {
    const cards = [
        { label: 'Total Pengguna', value: stats.users, icon: Users, color: 'bg-sky-500', href: '/admin/user' },
        { label: 'Total Aksi', value: stats.aksi, icon: Megaphone, color: 'bg-emerald-500', href: '/admin/aksi' },
        { label: 'Total Artikel', value: stats.artikel, icon: Newspaper, color: 'bg-amber-500', href: '/admin/artikel' },
    ];

    return (
        <>
            <Head title="Dashboard" />
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-slate-500">Ringkasan data EsEmKa.</p>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {cards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <Link key={card.label} href={card.href} className="group rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-slate-500">{card.label}</p>
                                    <p className="mt-2 text-3xl font-extrabold text-slate-900">{card.value}</p>
                                </div>
                                <div className={`grid h-12 w-12 place-items-center rounded-xl text-white ${card.color}`}>
                                    <Icon className="h-6 w-6" />
                                </div>
                            </div>
                            <p className="mt-4 text-sm font-semibold text-emerald-600 group-hover:underline">Kelola →</p>
                        </Link>
                    );
                })}
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="font-bold text-slate-900">Aksi Terbaru</h2>
                    <ul className="mt-4 divide-y divide-slate-100">
                        {recentAksi.map((item) => (
                            <li key={item.id} className="flex items-center justify-between py-3 text-sm">
                                <span className="font-medium text-slate-700">{item.title}</span>
                                <span className="text-slate-400">{formatDate(item.date)}</span>
                            </li>
                        ))}
                        {!recentAksi.length && <li className="py-3 text-sm text-slate-400">Belum ada data.</li>}
                    </ul>
                </div>
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                    <h2 className="font-bold text-slate-900">Artikel Terbaru</h2>
                    <ul className="mt-4 divide-y divide-slate-100">
                        {recentArtikel.map((item) => (
                            <li key={item.id} className="flex items-center justify-between py-3 text-sm">
                                <span className="font-medium text-slate-700">{item.title}</span>
                                <span className="text-slate-400">{formatDate(item.date)}</span>
                            </li>
                        ))}
                        {!recentArtikel.length && <li className="py-3 text-sm text-slate-400">Belum ada data.</li>}
                    </ul>
                </div>
            </div>
        </>
    );
}
