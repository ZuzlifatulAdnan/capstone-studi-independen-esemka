<script setup lang="ts">
import { Link, router, usePage } from '@inertiajs/vue3';
import { computed, ref } from 'vue';

const page = usePage();
const user = computed(() => (page.props.auth as { user: AppUser | null }).user);

const settings = computed(() => (page.props.settings as Record<string, string | null>) ?? {});
const appName = computed(() => settings.value.app_name || 'EsEmKa');
const logo = computed(() => settings.value.app_logo || '');

interface AppUser {
    id: number;
    name: string;
    username: string | null;
    email: string;
    roles: string[];
    is_admin: boolean;
}

const mobileOpen = ref(false);

const navLinks = computed(() => [
    { label: 'BERANDA', href: '/' },
    { label: 'KALKULATOR', href: user.value ? '/kalkulator' : '/login' },
    { label: 'TENTANG', href: '/about' },
    { label: 'ARTIKEL', href: '/artikel' },
    { label: 'AKSI LINGKUNGAN', href: user.value ? '/aksi' : '/login' },
]);

const currentPath = computed(() => page.url.split('?')[0]);

function isActive(href: string): boolean {
    if (href === '/') return currentPath.value === '/';
    return currentPath.value.startsWith(href);
}

function logout(): void {
    router.post('/logout');
}
</script>

<template>
    <header class="fixed inset-x-0 top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link href="/" class="flex items-center gap-2">
                <img v-if="logo" :src="logo" :alt="appName" class="h-9 w-9 rounded-full object-contain" />
                <span v-else class="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-lg font-bold text-white">{{ appName.charAt(0) }}</span>
                <span class="text-lg font-bold tracking-tight text-emerald-700">{{ appName }}</span>
            </Link>

            <!-- Desktop nav -->
            <nav class="hidden items-center gap-1 lg:flex">
                <Link
                    v-for="link in navLinks"
                    :key="link.href + link.label"
                    :href="link.href"
                    class="rounded-full px-3 py-2 text-sm font-semibold transition"
                    :class="isActive(link.href) ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:text-emerald-700'"
                >
                    {{ link.label }}
                </Link>

                <Link
                    v-if="user?.is_admin"
                    href="/admin"
                    class="rounded-full px-3 py-2 text-sm font-semibold text-amber-600 hover:text-amber-700"
                >
                    ADMIN
                </Link>

                <Link
                    v-if="!user"
                    href="/login"
                    class="ml-2 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                    MASUK
                </Link>
                <button
                    v-else
                    type="button"
                    class="ml-2 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                    @click="logout"
                >
                    KELUAR
                </button>
            </nav>

            <!-- Mobile toggle -->
            <button
                type="button"
                class="inline-flex items-center justify-center rounded-md p-2 text-slate-600 lg:hidden"
                aria-label="Toggle menu"
                @click="mobileOpen = !mobileOpen"
            >
                <svg class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </div>

        <!-- Mobile menu -->
        <div v-if="mobileOpen" class="border-t border-slate-100 bg-white lg:hidden">
            <nav class="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
                <Link
                    v-for="link in navLinks"
                    :key="'m-' + link.href + link.label"
                    :href="link.href"
                    class="rounded-lg px-3 py-2 text-sm font-semibold"
                    :class="isActive(link.href) ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'"
                    @click="mobileOpen = false"
                >
                    {{ link.label }}
                </Link>
                <Link v-if="user?.is_admin" href="/admin" class="rounded-lg px-3 py-2 text-sm font-semibold text-amber-600">ADMIN</Link>
                <Link
                    v-if="!user"
                    href="/login"
                    class="mt-1 rounded-full bg-emerald-600 px-5 py-2 text-center text-sm font-semibold text-white"
                >
                    MASUK
                </Link>
                <button
                    v-else
                    type="button"
                    class="mt-1 rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white"
                    @click="logout"
                >
                    KELUAR
                </button>
            </nav>
        </div>
    </header>
</template>
