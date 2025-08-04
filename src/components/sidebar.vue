<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
    <aside class="sidebar">
        <ul class="sidebar-menu">
            <li><RouterLink to="/">Dashboard</RouterLink></li>
            <li><RouterLink to="/leads">Leads</RouterLink></li>
            <li><RouterLink to="/customers">Customers</RouterLink></li>
            <!-- Add more menu items as needed -->
        </ul>
    </aside>
</template>

<style scoped>
    .sidebar {
        width: 250px;
        background-color: #f8f9fa;
        border-right: 1px solid #dee2e6;
        padding: 1rem;
    }

    .sidebar-menu {
        list-style: none;
        padding: 0;
        margin: 0;
    }

    .sidebar-menu li {
        margin-bottom: 1rem;
    }

    .sidebar-menu a {
        display: block;
        padding: 0.5rem 1rem;
        color: #2c3e50;
        text-decoration: none;
        border-radius: 4px;
    }

    .sidebar-menu a:hover {
        background-color: #e9ecef;
    }

    .sidebar-menu a.router-link-active {
        background-color: #e9ecef;
        font-weight: bold;
    }
</style>