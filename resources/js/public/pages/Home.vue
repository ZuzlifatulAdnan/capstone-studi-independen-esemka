<script setup lang="ts">
import { Head, Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';
import { formatDate } from '../../lib/format-date';

interface Article {
    id: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

defineProps<{ latestArticles: Article[] }>();

const page = usePage();
const user = computed(() => (page.props.auth as { user: unknown | null }).user);
const calculatorHref = computed(() => (user.value ? '/kalkulator' : '/login'));

const stats = [
    { label: 'Transportasi', value: 40, color: 'bg-emerald-500' },
    { label: 'Plastik', value: 35, color: 'bg-sky-500' },
    { label: 'Listrik', value: 15, color: 'bg-amber-500' },
    { label: 'Makanan', value: 10, color: 'bg-rose-500' },
];
</script>

<template>
    <Head title="Beranda" />

    <!-- Hero -->
    <section class="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-sky-50">
        <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
            <div>
                <span class="inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
                    🌱 Estimasi Emisi Karbon
                </span>
                <h1 class="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
                    Berperan dalam Perubahan: Bersama Kita Kurangi
                    <span class="text-emerald-600"> Emisi Karbon</span>
                </h1>
                <p class="mt-5 max-w-xl text-lg text-slate-600">
                    Ikut serta dalam upaya nyata pengurangan CO₂ dan membuat dampak kebaikan untuk kelestarian bumi dan
                    keberlangsungan kehidupan.
                </p>
                <div class="mt-8 flex flex-wrap gap-4">
                    <Link
                        :href="calculatorHref"
                        class="rounded-full bg-emerald-600 px-7 py-3 font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700"
                    >
                        Mulai Hitung
                    </Link>
                    <Link
                        href="/about"
                        class="rounded-full border border-slate-300 px-7 py-3 font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
                    >
                        Pelajari Lebih Lanjut
                    </Link>
                </div>
            </div>
            <div class="relative">
                <div class="aspect-square w-full rounded-[2rem] bg-gradient-to-tr from-emerald-400 to-sky-400 p-1 shadow-2xl">
                    <div class="flex h-full w-full flex-col items-center justify-center rounded-[1.9rem] bg-white p-8 text-center">
                        <div class="text-7xl">🌍</div>
                        <p class="mt-4 text-2xl font-bold text-slate-800">Net Zero Emission</p>
                        <p class="mt-2 text-slate-500">Wujudkan masa depan yang lebih biru</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- About teaser -->
    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-2">
            <div>
                <p class="text-sm font-semibold uppercase tracking-wider text-emerald-600">Tentang EsEmKa</p>
                <h2 class="mt-2 text-3xl font-bold text-slate-900">Estimasi Emisi Karbon</h2>
                <p class="mt-4 leading-relaxed text-slate-600">
                    Di EsEmKa, kami memiliki kepedulian tinggi terhadap masalah serius emisi karbon dan dampaknya
                    terhadap lingkungan. Perjalanan kami dimulai sebagai proyek capstone dalam program MSIB Kampus
                    Merdeka.
                </p>
                <p class="mt-4 leading-relaxed text-slate-600">
                    Tujuan utama kami adalah meningkatkan kesadaran masyarakat akan dampak emisi karbon dan mengajak
                    semua orang mengambil tindakan berkelanjutan.
                </p>
                <Link href="/about" class="mt-6 inline-block rounded-full bg-amber-500 px-6 py-3 font-semibold text-white transition hover:bg-amber-600">
                    Selengkapnya
                </Link>
            </div>
            <div class="overflow-hidden rounded-2xl shadow-xl">
                <iframe
                    class="aspect-video w-full"
                    src="https://www.youtube.com/embed/n4553xWQGy8"
                    title="Emisi Karbon"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen
                ></iframe>
            </div>
        </div>
    </section>

    <!-- Graph stats -->
    <section class="bg-sky-100/60 py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 class="text-center text-3xl font-bold text-slate-900">Data Karbon di Indonesia</h2>
            <p class="mx-auto mt-3 max-w-2xl text-center text-slate-600">
                Distribusi penyumbang emisi karbon dari berbagai sektor di Indonesia.
            </p>
            <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="stat in stats" :key="stat.label" class="rounded-2xl bg-white p-6 shadow-sm">
                    <div class="flex items-end justify-between">
                        <span class="text-4xl font-extrabold text-slate-900">{{ stat.value }}%</span>
                        <span class="h-3 w-3 rounded-full" :class="stat.color"></span>
                    </div>
                    <div class="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                        <div class="h-full rounded-full" :class="stat.color" :style="{ width: stat.value + '%' }"></div>
                    </div>
                    <p class="mt-3 font-semibold text-slate-700">{{ stat.label }}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Latest articles -->
    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div class="flex items-end justify-between">
            <div>
                <p class="text-sm font-semibold uppercase tracking-wider text-emerald-600">Artikel</p>
                <h2 class="mt-2 text-3xl font-bold text-slate-900">Mengetahui Dampak Emisi Karbon</h2>
            </div>
            <Link href="/artikel" class="hidden font-semibold text-emerald-600 hover:text-emerald-700 sm:inline">
                Lihat semua →
            </Link>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <article
                v-for="article in latestArticles"
                :key="article.id"
                class="group overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-lg"
            >
                <div class="aspect-video overflow-hidden">
                    <img :src="article.image" :alt="article.title" class="h-full w-full object-cover transition group-hover:scale-105" />
                </div>
                <div class="p-6">
                    <p class="text-xs font-semibold uppercase tracking-wider text-emerald-600">{{ formatDate(article.date) }}</p>
                    <h3 class="mt-2 text-lg font-bold text-slate-900">{{ article.title }}</h3>
                    <p class="mt-2 line-clamp-3 text-sm text-slate-600">{{ article.deskripsi }}</p>
                    <a
                        v-if="article.link"
                        :href="article.link"
                        target="_blank"
                        class="mt-4 inline-block text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                    >
                        Baca selengkapnya →
                    </a>
                </div>
            </article>
        </div>

        <p v-if="!latestArticles.length" class="mt-10 text-center text-slate-500">Belum ada artikel.</p>
    </section>
</template>
