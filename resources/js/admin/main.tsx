import { createInertiaApp } from '@inertiajs/react';
import { type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminLayout from './layouts/AdminLayout';

const appName = import.meta.env.VITE_APP_NAME || 'EsEmKa';

const pages = import.meta.glob('./pages/**/*.tsx');

createInertiaApp({
    title: (title) => (title ? `${title} - Admin ${appName}` : `Admin ${appName}`),
    resolve: async (name) => {
        const importPage = pages[`./pages/${name}.tsx`];

        if (!importPage) {
            throw new Error(`React page not found: ./pages/${name}.tsx`);
        }

        const module = (await importPage()) as { default: { layout?: (page: ReactNode) => ReactNode } };
        const page = module.default;

        page.layout = page.layout || ((p: ReactNode) => <AdminLayout>{p}</AdminLayout>);

        return module;
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    progress: {
        color: '#16a34a',
    },
});
