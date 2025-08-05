<script setup lang="ts">
	import { onMounted } from 'vue'
	import { RouterView } from 'vue-router'
	import { useAuthStore } from './stores/auth'
	import Navbar from './components/navbar.vue'
	import Sidebar from './components/sidebar.vue'
	import LoginForm from './components/LoginForm.vue'

	const authStore = useAuthStore()

	onMounted(() => {
		// Check for existing authentication on app startup
		authStore.checkAuth()
	})

	const handleLogin = async (credentials: { email: string; password: string; rememberMe: boolean }) => {
		await authStore.login(credentials)
	}
</script>

<template>
	<!-- Show login form if not authenticated -->
	<LoginForm v-if="!authStore.isAuthenticated" @login="handleLogin" />
	
	<!-- Show main app if authenticated -->
	<div v-else class="app-container">
		<Navbar />
		<div class="main-container">
			<Sidebar />
			<!-- Main Content -->
			<main class="content">
				<RouterView />
			</main>
		</div>
	</div>
</template>

<style scoped>
	.app-container {
		width: 100vw;
		min-height: 100vh;
		height: 100vh;
		display: flex;
		flex-direction: column;
		margin: 0;
		padding: 0;
		max-width: none;
		overflow-x: hidden;
	}

	.main-container {
		display: flex;
		flex: 1;
		width: 100vw;
		height: calc(100vh - 60px);
		overflow: hidden;
		max-width: none;
	}

	.content {
		flex: 1;
		width: 100%;
		height: 100%;
		padding: 0;
		overflow-y: auto;
		background-color: #f8f9fa;
		max-width: none;
	}
</style>
