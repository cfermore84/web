import { createRouter, createWebHistory } from 'vue-router'
import ProductCreatePage from '@/modules/admin/pages/ProductCreatePage.vue'
import CatalogPage from '@/modules/catalog/pages/CatalogPage.vue';
import ErrorPage from '@/modules/error/pages/ErrorPage.vue';

export const router = createRouter({
    history: createWebHistory(),
    routes: [
        // Guest & Logged routes
        { path: '/', name: 'catalog', component: CatalogPage },

        // Admin routes
        {
            path: '/admin/products/new',
            component: ProductCreatePage,
            meta: { requiresAuth: true, role: 'admin' },
        },

        // Error routes
        { path: '/error', name: 'error', component: ErrorPage },

        // Catch-all route for 404 errors
        {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            component: ErrorPage,
            props: { code: '404', message: 'La pàgina que cerques no existeix' }
        },
    ],
})