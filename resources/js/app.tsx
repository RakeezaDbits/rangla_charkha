import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { ToastProvider } from '@/components/Toast';
import '../css/app.css';

const appName = import.meta.env.VITE_APP_NAME || 'Rangla Charkha';

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) => resolvePageComponent(`./pages/${name}.tsx`, import.meta.glob('./pages/**/*.tsx')),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(
            <ToastProvider>
                <App {...props} />
            </ToastProvider>
        );

        const hidePreloader = () => {
            const preloader = document.getElementById('preloader');
            if (preloader) preloader.classList.add('loaded');
        };
        const start = Date.now();
        const minDelay = 500;
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                const elapsed = Date.now() - start;
                const remaining = Math.max(0, minDelay - elapsed);
                setTimeout(hidePreloader, remaining);
            });
        });
    },
    progress: {
        color: '#DC5960',
    },
});
