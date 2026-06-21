<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { formatDate } from '../../lib/format-date';

interface Article {
    id: number;
    title: string;
    deskripsi: string;
    image: string;
    date: string | null;
    link: string | null;
}

defineProps<{ articles: Article[] }>();
</script>

<template>
    <Head title="Artikel" />

    <section class="bg-gradient-to-br from-sky-600 to-emerald-600 py-20 text-center text-white">
        <div class="mx-auto max-w-3xl px-4">
            <h1 class="text-4xl font-extrabold sm:text-5xl">Artikel EsEmKa</h1>
            <p class="mt-4 text-lg text-sky-50">Wawasan dan informasi seputar emisi karbon dan keberlanjutan.</p>
        </div>
    </section>

    <section class="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div v-if="articles.length" class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <article
                v-for="article in articles"
                :key="article.id"
                class="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-lg"
            >
                <div class="aspect-video overflow-hidden">
                    <img :src="article.image" :alt="article.title" class="h-full w-full object-cover transition group-hover:scale-105" />
                </div>
                <div class="flex flex-1 flex-col p-6">
                    <p class="text-xs font-semibold uppercase tracking-wider text-emerald-600">{{ formatDate(article.date) }}</p>
                    <h3 class="mt-2 text-lg font-bold text-slate-900">{{ article.title }}</h3>
                    <p class="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">{{ article.deskripsi }}</p>
                    <a
                        v-if="article.link"
                        :href="article.link"
                        target="_blank"
                        class="mt-4 inline-block w-fit rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                    >
                        Selengkapnya
                    </a>
                </div>
            </article>
        </div>
        <p v-else class="text-center text-slate-500">Belum ada artikel yang dipublikasikan.</p>
    </section>
</template>
