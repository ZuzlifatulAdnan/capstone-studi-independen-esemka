<script setup lang="ts">
import { Head } from '@inertiajs/vue3';

interface Member {
    name: string;
    role: string;
    photo: string;
}

defineProps<{ team: Member[] }>();

const values = [
    { icon: '🌿', title: 'Kepedulian', desc: 'Peduli terhadap lingkungan dan dampak emisi karbon.' },
    { icon: '💡', title: 'Inovasi', desc: 'Solusi inovatif untuk mengurangi jejak karbon.' },
    { icon: '🤝', title: 'Kolaborasi', desc: 'Bergerak bersama masyarakat menuju net zero.' },
];
</script>

<template>
    <Head title="Tentang" />

    <section class="bg-gradient-to-br from-emerald-600 to-sky-600 py-24 text-center text-white">
        <div class="mx-auto max-w-3xl px-4">
            <h1 class="text-4xl font-extrabold sm:text-5xl">Tentang EsEmKa</h1>
            <p class="mt-4 text-lg text-emerald-50">
                Proyek capstone Tim C23-R4101 untuk meningkatkan kesadaran akan emisi karbon dan mendorong aksi nyata.
            </p>
        </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="grid gap-8 md:grid-cols-3">
            <div v-for="value in values" :key="value.title" class="rounded-2xl border border-slate-100 bg-white p-8 text-center shadow-sm">
                <div class="text-5xl">{{ value.icon }}</div>
                <h3 class="mt-4 text-xl font-bold text-slate-900">{{ value.title }}</h3>
                <p class="mt-2 text-slate-600">{{ value.desc }}</p>
            </div>
        </div>
    </section>

    <section class="bg-slate-50 py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 class="text-center text-3xl font-bold text-slate-900">Tim Kami</h2>
            <p class="mt-3 text-center text-slate-600">Orang-orang di balik EsEmKa.</p>
            <div class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="member in team" :key="member.name" class="rounded-2xl bg-white p-6 text-center shadow-sm">
                    <img :src="member.photo" :alt="member.name" class="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-emerald-100" />
                    <h3 class="mt-4 font-bold text-slate-900">{{ member.name }}</h3>
                    <p class="text-sm text-emerald-600">{{ member.role }}</p>
                </div>
            </div>
        </div>
    </section>
</template>
