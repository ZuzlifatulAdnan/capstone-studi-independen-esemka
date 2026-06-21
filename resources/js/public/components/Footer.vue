<script setup lang="ts">
import { Link, usePage } from '@inertiajs/vue3';
import { computed } from 'vue';

const page = usePage();
const settings = computed(() => (page.props.settings as Record<string, string | null>) ?? {});

const appName = computed(() => settings.value.app_name || 'EsEmKa');
const logo = computed(() => settings.value.app_logo || '');
const description = computed(
    () => settings.value.app_description || 'Estimasi Emisi Karbon — bersama mengurangi emisi CO₂ untuk masa depan yang lebih biru.',
);

const year = new Date().getFullYear();

// Inline brand glyphs so the footer needs no icon dependency.
const ICONS: Record<string, string> = {
    facebook: 'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z',
    instagram:
        'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41-.56-.22-.96-.48-1.38-.9-.42-.42-.68-.82-.9-1.38-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16Zm0 3.24a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2Zm0 10.89a4.29 4.29 0 1 1 0-8.58 4.29 4.29 0 0 1 0 8.58Zm6.85-11.15a1.54 1.54 0 1 1-3.08 0 1.54 1.54 0 0 1 3.08 0Z',
    twitter: 'M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.66l7.73-8.84L1.23 2.25h6.83l4.71 6.23 5.47-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.05l12.03 15.64Z',
    youtube:
        'M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z',
    tiktok: 'M16.6 5.82a4.28 4.28 0 0 1-1.06-2.82h-3.2v12.93a2.59 2.59 0 1 1-2.59-2.59c.26 0 .51.04.75.11V9.9a5.79 5.79 0 0 0-.75-.05 5.79 5.79 0 1 0 5.79 5.79V9.01a7.46 7.46 0 0 0 4.37 1.4V7.2a4.28 4.28 0 0 1-3.31-1.38Z',
    linkedin:
        'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z',
};

const socials = computed(() =>
    [
        { key: 'facebook', label: 'Facebook' },
        { key: 'instagram', label: 'Instagram' },
        { key: 'twitter', label: 'Twitter / X' },
        { key: 'youtube', label: 'YouTube' },
        { key: 'tiktok', label: 'TikTok' },
        { key: 'linkedin', label: 'LinkedIn' },
    ]
        .map((s) => ({ ...s, url: settings.value['social_' + s.key] || '', icon: ICONS[s.key] }))
        .filter((s) => s.url),
);

const contactEmail = computed(() => settings.value.contact_email || '');
const contactPhone = computed(() => settings.value.contact_phone || '');
const contactAddress = computed(() => settings.value.contact_address || '');
const hasContact = computed(() => contactEmail.value || contactPhone.value || contactAddress.value);
</script>

<template>
    <footer class="mt-24 bg-slate-900 text-slate-300">
        <div class="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
            <div class="md:col-span-1">
                <div class="flex items-center gap-2">
                    <img v-if="logo" :src="logo" :alt="appName" class="h-9 w-9 rounded-full object-contain" />
                    <span v-else class="grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-lg font-bold text-white">
                        {{ appName.charAt(0) }}
                    </span>
                    <span class="text-lg font-bold text-white">{{ appName }}</span>
                </div>
                <p class="mt-4 text-sm leading-relaxed text-slate-400">{{ description }}</p>

                <!-- Social icons -->
                <div v-if="socials.length" class="mt-5 flex flex-wrap gap-3">
                    <a
                        v-for="s in socials"
                        :key="s.key"
                        :href="s.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        :aria-label="s.label"
                        :title="s.label"
                        class="grid h-9 w-9 place-items-center rounded-full bg-slate-800 text-slate-300 transition hover:bg-emerald-600 hover:text-white"
                    >
                        <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path :d="s.icon" />
                        </svg>
                    </a>
                </div>
            </div>

            <div>
                <h3 class="text-sm font-semibold uppercase tracking-wider text-white">Navigasi</h3>
                <ul class="mt-4 space-y-2 text-sm">
                    <li><Link href="/" class="hover:text-emerald-400">Beranda</Link></li>
                    <li><Link href="/about" class="hover:text-emerald-400">Tentang</Link></li>
                    <li><Link href="/artikel" class="hover:text-emerald-400">Artikel</Link></li>
                    <li><Link href="/aksi" class="hover:text-emerald-400">Aksi Lingkungan</Link></li>
                </ul>
            </div>

            <div>
                <h3 class="text-sm font-semibold uppercase tracking-wider text-white">Lainnya</h3>
                <ul class="mt-4 space-y-2 text-sm">
                    <li><Link href="/kalkulator" class="hover:text-emerald-400">Kalkulator</Link></li>
                    <li><Link href="/aksi" class="hover:text-emerald-400">Events</Link></li>
                    <li><Link href="/artikel" class="hover:text-emerald-400">Blog</Link></li>
                </ul>
            </div>

            <div>
                <h3 class="text-sm font-semibold uppercase tracking-wider text-white">Hubungi</h3>
                <ul v-if="hasContact" class="mt-4 space-y-2 text-sm">
                    <li v-if="contactEmail">
                        <a :href="'mailto:' + contactEmail" class="hover:text-emerald-400">{{ contactEmail }}</a>
                    </li>
                    <li v-if="contactPhone">
                        <a :href="'tel:' + contactPhone.replace(/\s+/g, '')" class="hover:text-emerald-400">{{ contactPhone }}</a>
                    </li>
                    <li v-if="contactAddress" class="text-slate-400">{{ contactAddress }}</li>
                </ul>
                <ul v-else class="mt-4 space-y-2 text-sm text-slate-400">
                    <li>Hubungi kami melalui media sosial.</li>
                </ul>
            </div>
        </div>
        <div class="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
            &copy; {{ year }} Copyright {{ appName }}. All Rights Reserved.
        </div>
    </footer>
</template>
