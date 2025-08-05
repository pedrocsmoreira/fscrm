<script setup lang="ts">
    import { ref, onMounted } from 'vue'
    import LeadsDataTable from '../components/LeadsDataTable.vue'

    interface Lead {
        id: number
        companyName: string
        personName: string
        email: string
        status: string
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
                    email: "john.smith@acme.com",
                    status: "New"
                },
                {
                    id: 2,
                    companyName: "Tech Solutions Inc",
                    personName: "Sarah Johnson",
                    email: "sarah.johnson@techsolutions.com",
                    status: "Contacted"
                },
                {
                    id: 3,
                    companyName: "Global Dynamics",
                    personName: "Michael Brown",
                    email: "michael.brown@globaldynamics.com",
                    status: "Qualified"
                },
                {
                    id: 4,
                    companyName: "Innovation Labs",
                    personName: "Emily Davis",
                    email: "emily.davis@innovationlabs.com",
                    status: "Proposal"
                },
                {
                    id: 5,
                    companyName: "Future Enterprises",
                    personName: "David Wilson",
                    email: "david.wilson@futureenterprises.com",
                    status: "Negotiation"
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
    </div>

    <div class="datatable-wrapper">
      <LeadsDataTable
        :leads="leads"
        :loading="loading"
        v-model:global-filter="globalFilter"
        @view-lead="viewLead"
        @edit-lead="editLead"
        @refresh="refreshData"
      />
    </div>
  </div>
</template><style scoped>
.leads-page {
  width: 100%;
  min-height: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 1rem;
  box-sizing: border-box;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
  flex-shrink: 0;
}

.page-header h1 {
  margin: 0;
  color: #2c3e50;
  font-size: 2rem;
}

.datatable-wrapper {
  flex: 1;
  width: 100%;
  min-width: 0;
  overflow: hidden;
}
</style>
