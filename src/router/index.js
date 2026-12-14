import { createWebHistory, createRouter } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import UsersView from '@/views/UsersView.vue';
import ExpedientesView from '@/views/ExpedientesView.vue';

const routes = [
    { path: '/', component: HomeView },
    { path: '/expedientes', component: ExpedientesView },
    { path: '/profesionales', component: UsersView }
];

const router = createRouter({
    history: createWebHistory(),
    routes
});

export default router;