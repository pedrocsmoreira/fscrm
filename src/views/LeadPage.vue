<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import DataTable from 'primevue/datatable'
    import Column from 'primevue/column'
    import Button from 'primevue/button'
    import InputText from 'primevue/inputtext'
    import 'primeicons/primeicons.css'

    interface Lead {
        id: number
        companyName: string
        personName: string
        email: string
    }

    const leads = ref<Lead[]>([])
    const loading = ref(false)
    const globalFilter = ref('')

    // Mock API call - replace with your actual API endpoint
    const fetchLeads = async () => {
        loading.value = true
        try {
            // Simulating API call with mock data
            // Replace this with your actual API call:
            // const response = await fetch('/api/leads')
            // const data = await response.json()
            
            // Mock data for demonstration
            const mockData: Lead[] = [
                {
                    id: 1,
                    companyName: "Acme Corporation",
                    personName: "John Smith",
                    email: "john.smith@acme.com"
                },
                {
                    id: 2,
                    companyName: "Tech Solutions Inc",
                    personName: "Sarah Johnson",
                    email: "sarah.johnson@techsolutions.com"
                },
                {
                    id: 3,
                    companyName: "Global Dynamics",
                    personName: "Michael Brown",
                    email: "michael.brown@globaldynamics.com"
                },
                {
                    id: 4,
                    companyName: "Innovation Labs",
                    personName: "Emily Davis",
                    email: "emily.davis@innovationlabs.com"
                },
                {
                    id: 5,
                    companyName: "Future Enterprises",
                    personName: "David Wilson",
                    email: "david.wilson@futureenterprises.com"
                }
            ]
            
            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1000))
            leads.value = mockData
        } catch (error) {
            console.error('Error fetching leads:', error)
        } finally {
            loading.value = false
        }
    }

    const refreshData = () => {
        fetchLeads()
    }

    const viewLead = (lead: Lead) => {
        // TODO: Implement view lead functionality
        console.log('Viewing lead:', lead)
    }

    const editLead = (lead: Lead) => {
        // TODO: Implement edit lead functionality
        console.log('Editing lead:', lead)
    }

        onMounted(() => {
        fetchLeads()
    })
</script>

<template>
    <div class="leads-page">
        <div class="page-header">
            <h1>Leads</h1>
            <Button 
                icon="pi pi-refresh" 
                label="Refresh" 
                @click="refreshData"
                :loading="loading"
                class="refresh-btn"
            />
        </div>

        <div class="table-container">
            <div class="table-header">
                <div class="search-container">
                    <span class="p-input-icon-left">
                        <i class="pi pi-search" />
                        <InputText 
                        v-model="globalFilter" 
                        placeholder="Search leads..." 
                        class="search-input"
                        />
                    </span>
                </div>
            </div>

            <DataTable 
                :value="leads" 
                :loading="loading"
                :paginator="true" 
                :rows="10"
                :rowsPerPageOptions="[5, 10, 20, 50]"
                :globalFilter="globalFilter"
                responsiveLayout="scroll"
                paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                currentPageReportTemplate="Showing {first} to {last} of {totalRecords} leads"
                class="leads-table"
            >
                <template #empty>
                    <div class="empty-state">
                        <i class="pi pi-info-circle"></i>
                        <p>No leads found.</p>
                    </div>
                </template>

                <template #loading>
                    <div class="loading-state">
                        <i class="pi pi-spinner pi-spin"></i>
                        <p>Loading leads...</p>
                    </div>
                </template>

                <Column field="companyName" header="Company Name" sortable>
                    <template #body="{ data }">
                        <div class="company-cell">
                            <i class="pi pi-building"></i>
                            <span>{{ data.companyName }}</span>
                        </div>
                    </template>
                </Column>

                <Column field="personName" header="Contact Person" sortable>
                    <template #body="{ data }">
                        <div class="person-cell">
                            <i class="pi pi-user"></i>
                            <span>{{ data.personName }}</span>
                        </div>
                    </template>
                </Column>

                <Column field="email" header="Email" sortable>
                    <template #body="{ data }">
                        <div class="email-cell">
                            <i class="pi pi-envelope"></i>
                            <a :href="`mailto:${data.email}`" class="email-link">
                                {{ data.email }}
                            </a>
                        </div>
                    </template>
                </Column>

                <Column header="Actions" :exportable="false">
                    <template #body="{ data }">
                        <div class="action-buttons">
                            <Button 
                                icon="pi pi-eye" 
                                class="p-button-rounded p-button-info p-button-sm"
                                v-tooltip="'View Details'"
                                @click="viewLead(data)"
                            />
                            <Button 
                                icon="pi pi-pencil" 
                                class="p-button-rounded p-button-success p-button-sm"
                                v-tooltip="'Edit Lead'"
                                @click="editLead(data)"
                            />
                        </div>
                    </template>
                </Column>
            </DataTable>
        </div>
    </div>
</template>

<style scoped>
.leads-page {
  padding: 1rem;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.page-header h1 {
  margin: 0;
  color: #2c3e50;
  font-size: 2rem;
}

.refresh-btn {
  margin-left: auto;
}

.table-container {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}

.table-header {
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
  background-color: #f8f9fa;
}

.search-container {
  display: flex;
  justify-content: flex-end;
}

.search-input {
  width: 300px;
}

.leads-table {
  border: none;
}

.company-cell,
.person-cell,
.email-cell {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.email-link {
  color: #007bff;
  text-decoration: none;
}

.email-link:hover {
  text-decoration: underline;
}

.action-buttons {
  display: flex;
  gap: 0.5rem;
}

.empty-state,
.loading-state {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
}

.empty-state i,
.loading-state i {
  font-size: 2rem;
  margin-bottom: 0.5rem;
  display: block;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .search-input {
    width: 100%;
  }

  .search-container {
    width: 100%;
  }
}
</style>
