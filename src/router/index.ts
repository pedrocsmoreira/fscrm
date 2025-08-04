import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'dashboard',
			component: () => import('../views/DashboardView.vue')
		},
		{
			path: '/leads',
			name: 'leads',
			component: () => import('../views/LeadPage.vue')
		}
	],
})

export default router
