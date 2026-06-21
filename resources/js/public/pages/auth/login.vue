<script setup lang="ts">
import { Head, Link, useForm } from '@inertiajs/vue3';

defineProps<{ canResetPassword?: boolean; status?: string | null }>();

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

function submit(): void {
    form.post('/login', {
        onFinish: () => form.reset('password'),
    });
}
</script>

<template>
    <Head title="Masuk" />

    <div class="flex min-h-screen items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-4 py-12">
        <div class="w-full max-w-md">
            <Link href="/" class="mb-8 flex items-center justify-center gap-2">
                <span class="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-xl font-bold text-white">E</span>
                <span class="text-2xl font-bold text-emerald-700">EsEmKa</span>
            </Link>

            <div class="rounded-2xl border border-slate-100 bg-white p-8 shadow-xl">
                <h1 class="text-2xl font-bold text-slate-900">Masuk</h1>
                <p class="mt-1 text-sm text-slate-500">Selamat datang kembali! Silakan masuk ke akunmu.</p>

                <p v-if="status" class="mt-4 rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">{{ status }}</p>

                <form class="mt-6 space-y-5" @submit.prevent="submit">
                    <div>
                        <label class="mb-1 block text-sm font-semibold text-slate-700">Username atau Email</label>
                        <input
                            v-model="form.email"
                            type="text"
                            required
                            autofocus
                            class="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                        />
                        <p v-if="form.errors.email" class="mt-1 text-sm text-red-600">{{ form.errors.email }}</p>
                    </div>

                    <div>
                        <label class="mb-1 block text-sm font-semibold text-slate-700">Password</label>
                        <input
                            v-model="form.password"
                            type="password"
                            required
                            class="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                        />
                        <p v-if="form.errors.password" class="mt-1 text-sm text-red-600">{{ form.errors.password }}</p>
                    </div>

                    <label class="flex items-center gap-2 text-sm text-slate-600">
                        <input v-model="form.remember" type="checkbox" class="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
                        Ingat saya
                    </label>

                    <button
                        type="submit"
                        :disabled="form.processing"
                        class="w-full rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
                    >
                        {{ form.processing ? 'Memproses...' : 'Masuk' }}
                    </button>
                </form>

                <p class="mt-6 text-center text-sm text-slate-600">
                    Belum punya akun?
                    <Link href="/register" class="font-semibold text-emerald-600 hover:text-emerald-700">Daftar sekarang</Link>
                </p>
            </div>

            <p class="mt-6 text-center text-sm">
                <Link href="/" class="text-slate-500 hover:text-emerald-700">← Kembali ke beranda</Link>
            </p>
        </div>
    </div>
</template>
