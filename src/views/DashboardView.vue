<script setup lang="ts">
// Dashboard logic here
</script>

<template>
    <div class="dashboard">
        <h1>Dashboard</h1>
        <p>Welcome to your CRM Dashboard!</p>
        
        <div class="dashboard-cards">
            <div class="card">
                <h3>Total Leads</h3>
                <p class="metric">25</p>
            </div>
            
            <div class="card">
                <h3>Active Customers</h3>
                <p class="metric">12</p>
            </div>
            
            <div class="card">
                <h3>Revenue</h3>
                <p class="metric">$45,200</p>
            </div>
        </div>
    </div>
</template>

<style scoped>
    .dashboard {
        padding: 1rem;
    }

    .dashboard h1 {
        color: #2c3e50;
        margin-bottom: 1rem;
    }

    .dashboard-cards {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1rem;
        margin-top: 2rem;
    }

    .card {
        background: white;
        padding: 1.5rem;
        border-radius: 8px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        text-align: center;
    }

    .card h3 {
        color: #2c3e50;
        margin-bottom: 0.5rem;
    }

    .metric {
        font-size: 2rem;
        font-weight: bold;
        color: #007bff;
        margin: 0;
    }
</style>
