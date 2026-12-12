import { createWebHistory, createRouter } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import ProductView from '@/views/ProductView.vue';
import UsersView from '@/views/UsersView.vue';

const routes = [
    { path: '/', component: HomeView },
    { path: '/productos', component: ProductView },
    { path: '/usuarios', component: UsersView }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;