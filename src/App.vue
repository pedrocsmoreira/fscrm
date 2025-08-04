<script setup lang="ts">
	import { RouterView } from 'vue-router'
	import Navbar from './components/navbar.vue'
	import Sidebar from './components/sidebar.vue'
</script>

<template>
	<div class="app-container">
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
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.main-container {
		display: flex;
		flex: 1;
		height: calc(100vh - 60px);
	}

	.content {
		flex: 1;
		padding: 2rem;
		overflow-y: auto;
	}
</style>
