import { Link, router, usePage } from '@inertiajs/react';
import { LayoutDashboard, LogOut, Megaphone, Newspaper, Settings, Users, type LucideIcon } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';

interface AuthUser {
    id: number;
    name: string;
    username: string | null;
    email: string;
    roles: string[];
    is_admin: boolean;
}

interface PageProps {
    auth: { user: AuthUser | null };
    flash?: { success?: string; error?: string };
    settings?: Record<string, string | null>;
    [key: string]: unknown;
}

const navItems: { label: string; href: string; icon: LucideIcon; match: string }[] = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, match: '/admin' },
    { label: 'Aksi Lingkungan', href: '/admin/aksi', icon: Megaphone, match: '/admin/aksi' },
    { label: 'Artikel', href: '/admin/artikel', icon: Newspaper, match: '/admin/artikel' },
    { label: 'Pengguna', href: '/admin/user', icon: Users, match: '/admin/user' },
    { label: 'Pengaturan', href: '/admin/settings', icon: Settings, match: '/admin/settings' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
    const { props, url } = usePage<PageProps>();
    const user = props.auth.user;
    const flash = props.flash;
    const settings = props.settings ?? {};
    const appName = settings.app_name || 'EsEmKa';
    const logo = settings.app_logo || '';
    const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

    useEffect(() => {
        if (flash?.success) setToast({ type: 'success', message: flash.success });
        else if (flash?.error) setToast({ type: 'error', message: flash.error });
    }, [flash?.success, flash?.error]);

    useEffect(() => {
        if (!toast) return;
        const t = window.setTimeout(() => setToast(null), 3500);
        return () => window.clearTimeout(t);
    }, [toast]);

    const isActive = (match: string) => (match === '/admin' ? url === '/admin' : url.startsWith(match));

    return (
        <div className="min-h-screen bg-slate-100">
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-slate-900 text-slate-300 lg:flex">
                <div className="flex h-16 items-center gap-2 border-b border-slate-800 px-6">
                    {logo ? (
                        <img src={logo} alt={appName} className="h-9 w-9 rounded-full bg-white object-contain p-0.5" />
                    ) : (
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-lg font-bold text-white">{appName.charAt(0)}</span>
                    )}
                    <span className="text-lg font-bold text-white">{appName} Admin</span>
                </div>
                <nav className="flex-1 space-y-1 px-4 py-6">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                                    isActive(item.match) ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }`}
                            >
                                <Icon className="h-5 w-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
                <div className="border-t border-slate-800 px-4 py-4">
                    <a href="/" className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-800 hover:text-white">
                        ← Lihat Situs
                    </a>
                </div>
            </aside>

            {/* Main */}
            <div className="lg:pl-64">
                <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6">
                    <div className="flex items-center gap-2 lg:hidden">
                        {logo ? (
                            <img src={logo} alt={appName} className="h-8 w-8 rounded-full object-contain" />
                        ) : (
                            <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-sm font-bold text-white">{appName.charAt(0)}</span>
                        )}
                        <span className="font-bold text-slate-900">{appName} Admin</span>
                    </div>
                    <div className="ml-auto flex items-center gap-4">
                        <div className="text-right">
                            <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
                            <p className="text-xs text-slate-500">{user?.email}</p>
                        </div>
                        <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 font-bold text-emerald-700">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                        <button
                            type="button"
                            onClick={() => router.post('/logout')}
                            className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                        >
                            <LogOut className="h-4 w-4" />
                            Keluar
                        </button>
                    </div>
                </header>

                {/* Mobile nav */}
                <nav className="flex gap-1 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold ${
                                isActive(item.match) ? 'bg-emerald-600 text-white' : 'text-slate-600'
                            }`}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <main className="p-6">{children}</main>
            </div>

            {/* Toast */}
            {toast && (
                <div
                    className={`fixed right-6 top-20 z-50 rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-lg ${
                        toast.type === 'error' ? 'bg-red-500' : 'bg-emerald-600'
                    }`}
                >
                    {toast.message}
                </div>
            )}
        </div>
    );
}
