<script setup lang="ts">
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
}
</script>

<template>
    <nav class="navbar">
        <div class="navbar-brand">CRM</div>
        <div class="navbar-content">
            <div class="user-info">
                <span class="welcome-text">Welcome, {{ authStore.user?.name }}</span>
                <button @click="handleLogout" class="logout-button">
                    <i class="pi pi-sign-out"></i>
                    Logout
                </button>
            </div>
        </div>
    </nav>
</template>

<style scoped>
    .navbar {
        background-color: #2c3e50;
        color: white;
        padding: 1rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        height: 60px;
    }

    .navbar-brand {
        font-size: 1.5rem;
        font-weight: bold;
    }

    .navbar-content {
        display: flex;
        align-items: center;
    }

    .user-info {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    .welcome-text {
        font-size: 0.9rem;
        color: #ecf0f1;
    }

    .logout-button {
        background: #e74c3c;
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 4px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.9rem;
        transition: background-color 0.2s;
    }

    .logout-button:hover {
        background: #c0392b;
    }

    .logout-button i {
        font-size: 0.8rem;
    }
</style>
