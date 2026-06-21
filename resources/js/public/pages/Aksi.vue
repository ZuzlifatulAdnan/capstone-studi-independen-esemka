<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { formatDate } from '../../lib/format-date';

interface Item {
    id: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

defineProps<{ aksi: Item[]; articles: Item[] }>();
</script>

<template>
    <Head title="Aksi Lingkungan" />

    <!-- Jumbotron -->
    <section class="bg-gradient-to-br from-emerald-700 via-emerald-600 to-sky-600 py-24 text-white">
        <div class="mx-auto max-w-4xl px-4 text-center">
            <h1 class="text-4xl font-extrabold leading-tight sm:text-5xl">
                Suara Warga untuk Strategi Pengendalian Pengurangan Karbon
            </h1>
            <p class="mt-5 text-lg text-emerald-50">
                Yuk, sumbangkan kegiatanmu untuk ikut dukung langkah-langkah pengendalian penggunaan karbon di daerahmu!
            </p>
            <a
                href="#aksi"
                class="mt-8 inline-block rounded-full bg-amber-500 px-8 py-3 font-semibold text-white shadow-lg transition hover:bg-amber-600"
            >
                Saksikan Disini
            </a>
        </div>
    </section>

    <!-- Campaigns -->
    <section id="aksi" class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 class="text-3xl font-bold text-slate-900">Kampanye Aksi Lingkungan</h2>
        <div v-if="aksi.length" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <article
                v-for="item in aksi"
                :key="item.id"
                class="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-lg"
            >
                <div class="aspect-video overflow-hidden">
                    <img :src="item.image" :alt="item.title" class="h-full w-full object-cover transition group-hover:scale-105" />
                </div>
                <div class="flex flex-1 flex-col p-5">
                    <p class="text-xs font-semibold text-emerald-600">{{ formatDate(item.date) }}</p>
                    <h3 class="mt-1 font-bold text-slate-900">{{ item.title }}</h3>
                    <p class="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{{ item.deskripsi }}</p>
                    <a
                        v-if="item.link"
                        :href="item.link"
                        target="_blank"
                        class="mt-3 inline-block w-fit rounded-full bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
                    >
                        Selengkapnya
                    </a>
                </div>
            </article>
        </div>
        <p v-else class="mt-8 text-slate-500">Belum ada kampanye aksi.</p>
    </section>

    <!-- Latest articles -->
    <section class="bg-slate-50 py-20">
        <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 class="text-3xl font-bold text-slate-900">Artikel Terbaru</h2>
            <div class="mt-8 space-y-6">
                <article
                    v-for="item in articles"
                    :key="item.id"
                    class="flex flex-col gap-5 overflow-hidden rounded-2xl bg-white p-5 shadow-sm sm:flex-row"
                >
                    <img :src="item.image" :alt="item.title" class="h-40 w-full rounded-xl object-cover sm:w-56" />
                    <div class="flex flex-1 flex-col justify-center">
                        <h3 class="text-lg font-bold text-slate-900">{{ item.title }}</h3>
                        <p class="mt-2 text-sm text-slate-600">{{ item.deskripsi }}</p>
                        <p class="mt-2 text-xs text-slate-400">{{ formatDate(item.date) }}</p>
                        <a
                            v-if="item.link"
                            :href="item.link"
                            target="_blank"
                            class="mt-3 inline-block w-fit text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                        >
                            Baca selengkapnya →
                        </a>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>
