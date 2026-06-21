<script setup lang="ts">
import { usePage } from '@inertiajs/vue3';
import { computed, watch } from 'vue';
import Footer from '../components/Footer.vue';
import Navbar from '../components/Navbar.vue';

const page = usePage();
const flash = computed(() => page.props.flash as { success?: string; error?: string } | undefined);

// Simple auto-dismiss toast for flash messages.
watch(
    () => flash.value?.success,
    (value) => {
        if (value) {
            window.setTimeout(() => {
                const el = document.getElementById('flash-toast');
                if (el) el.style.display = 'none';
            }, 3500);
        }
    },
);
</script>

<template>
    <div class="flex min-h-screen flex-col">
        <Navbar />

        <div
            v-if="flash?.success || flash?.error"
            id="flash-toast"
            class="fixed right-4 top-20 z-50 rounded-lg px-4 py-3 text-sm font-semibold text-white shadow-lg"
            :class="flash?.error ? 'bg-red-500' : 'bg-emerald-600'"
        >
            {{ flash?.error || flash?.success }}
        </div>

        <main class="flex-1 pt-16">
            <slot />
        </main>

        <Footer />
    </div>
</template>
