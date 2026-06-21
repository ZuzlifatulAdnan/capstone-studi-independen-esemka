<script setup lang="ts">
import { Head } from '@inertiajs/vue3';
import { computed, ref } from 'vue';

const props = defineProps<{
    factors: { electricity: number; gasoline: number; diesel: number };
}>();

const electricity = ref<number | null>(null);
const gasoline = ref<number | null>(null);
const diesel = ref<number | null>(null);
const result = ref<number | null>(null);

const breakdown = computed(() => [
    { label: 'Listrik', icon: '⚡', value: (electricity.value || 0) * props.factors.electricity },
    { label: 'Bensin', icon: '⛽', value: (gasoline.value || 0) * props.factors.gasoline },
    { label: 'Diesel', icon: '🛢️', value: (diesel.value || 0) * props.factors.diesel },
]);

function calculate(): void {
    const total =
        (electricity.value || 0) * props.factors.electricity +
        (gasoline.value || 0) * props.factors.gasoline +
        (diesel.value || 0) * props.factors.diesel;
    result.value = Math.round(total * 100) / 100;
}

function reset(): void {
    electricity.value = null;
    gasoline.value = null;
    diesel.value = null;
    result.value = null;
}
</script>

<template>
    <Head title="Kalkulator" />

    <section class="bg-gradient-to-br from-emerald-50 to-sky-50 py-16">
        <div class="mx-auto max-w-3xl px-4 text-center">
            <h1 class="text-4xl font-extrabold text-slate-900">Kalkulator Emisi Karbon</h1>
            <p class="mt-3 text-slate-600">
                Hitung estimasi jejak karbonmu berdasarkan pemakaian listrik, bensin, dan diesel.
            </p>
        </div>
    </section>

    <section class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div class="grid gap-8 lg:grid-cols-5">
            <form class="lg:col-span-3 space-y-5 rounded-2xl border border-slate-100 bg-white p-8 shadow-sm" @submit.prevent="calculate">
                <div>
                    <label class="mb-1 block text-sm font-semibold text-slate-700">⚡ Pemakaian Listrik (kWh)</label>
                    <input
                        v-model.number="electricity"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0"
                        class="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                    />
                </div>
                <div>
                    <label class="mb-1 block text-sm font-semibold text-slate-700">⛽ Pemakaian Bensin (Liter)</label>
                    <input
                        v-model.number="gasoline"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0"
                        class="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                    />
                </div>
                <div>
                    <label class="mb-1 block text-sm font-semibold text-slate-700">🛢️ Pemakaian Diesel (Liter)</label>
                    <input
                        v-model.number="diesel"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="0"
                        class="w-full rounded-lg border border-slate-300 px-4 py-2.5 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-200"
                    />
                </div>
                <div class="flex gap-3 pt-2">
                    <button type="submit" class="flex-1 rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white transition hover:bg-emerald-700">
                        Hitung Jejak Karbon
                    </button>
                    <button type="button" class="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-600 transition hover:bg-slate-50" @click="reset">
                        Reset
                    </button>
                </div>
            </form>

            <div class="lg:col-span-2 flex flex-col justify-center rounded-2xl bg-slate-900 p-8 text-center text-white">
                <p class="text-sm uppercase tracking-wider text-slate-400">Total Estimasi</p>
                <p class="mt-2 text-4xl font-extrabold text-emerald-400">
                    {{ result !== null ? result.toFixed(2) : '0.00' }}
                </p>
                <p class="text-sm text-slate-400">kg CO₂-eq</p>

                <div class="mt-6 space-y-2 text-left text-sm">
                    <div v-for="b in breakdown" :key="b.label" class="flex items-center justify-between border-b border-slate-700 pb-2">
                        <span class="text-slate-300">{{ b.icon }} {{ b.label }}</span>
                        <span class="font-semibold">{{ b.value.toFixed(2) }} kg</span>
                    </div>
                </div>
            </div>
        </div>

        <p class="mt-6 text-center text-xs text-slate-400">
            Faktor emisi: Listrik {{ factors.electricity }} · Bensin {{ factors.gasoline }} · Diesel {{ factors.diesel }} (kg CO₂ per satuan)
        </p>
    </section>
</template>
