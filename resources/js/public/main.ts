import { createInertiaApp } from '@inertiajs/vue3';
import { createApp, h, type DefineComponent } from 'vue';
import PublicLayout from './layouts/PublicLayout.vue';

const appName = import.meta.env.VITE_APP_NAME || 'EsEmKa';

const pages = import.meta.glob<DefineComponent>('./pages/**/*.vue');

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : `${appName} | Estimasi Emisi Karbon`),
    resolve: async (name) => {
        const importPage = pages[`./pages/${name}.vue`];

        if (!importPage) {
            throw new Error(`Vue page not found: ./pages/${name}.vue`);
        }

        const page = (await importPage()).default;

        // Auth pages render their own centered card; every other public page
        // gets the shared navbar + footer layout.
        if (page.layout === undefined && !name.startsWith('auth/')) {
            page.layout = PublicLayout;
        }

        return page;
    },
    setup({ el, App, props, plugin }) {
        createApp({ render: () => h(App, props) })
            .use(plugin)
            .mount(el);
    },
    progress: {
        color: '#16a34a',
    },
});
