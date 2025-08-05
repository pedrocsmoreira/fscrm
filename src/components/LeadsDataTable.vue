<script setup lang="ts">
    import { ref } from 'vue'
    import DataTable from 'primevue/datatable'
    import Column from 'primevue/column'
    import Button from 'primevue/button'
    import InputText from 'primevue/inputtext'

    interface Lead {
    id: number
    companyName: string
    personName: string
    email: string
    status: string
    }

    interface Props {
        leads: Lead[]
        loading?: boolean
        globalFilter?: string
    }

    interface Emits {
        (e: 'update:globalFilter', value: string): void
        (e: 'view-lead', lead: Lead): void
        (e: 'edit-lead', lead: Lead): void
        (e: 'refresh'): void
    }

    const props = withDefaults(defineProps<Props>(), {
        loading: false,
        globalFilter: ''
    })

    const emit = defineEmits<Emits>()

    const localGlobalFilter = ref(props.globalFilter)

    const updateGlobalFilter = (value: string | undefined) => {
        const filterValue = value || ''
        localGlobalFilter.value = filterValue
        emit('update:globalFilter', filterValue)
    }

    const handleViewLead = (lead: Lead) => {
        emit('view-lead', lead)
    }

    const handleEditLead = (lead: Lead) => {
        emit('edit-lead', lead)
    }

    const handleRefresh = () => {
        emit('refresh')
    }
</script>

<template>
  <div class="datatable-container">
    <div class="table-header">
      <div class="header-actions">
        <div class="search-container">
          <span class="p-input-icon-left">
            <i class="pi pi-search" />
            <InputText 
              :model-value="localGlobalFilter"
              @update:model-value="updateGlobalFilter"
              placeholder="Search leads..." 
              class="search-input"
            />
          </span>
        </div>
        <Button 
          icon="pi pi-refresh" 
          label="Refresh" 
          @click="handleRefresh"
          :loading="loading"
          class="refresh-btn"
        />
      </div>
    </div>

    <DataTable 
      :value="leads" 
      :loading="loading"
      :paginator="true" 
      :rows="10"
      :rowsPerPageOptions="[5, 10, 20, 50]"
      :globalFilter="localGlobalFilter"
      responsiveLayout="scroll"
      paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
      currentPageReportTemplate="Showing {first} to {last} of {totalRecords} leads"
      class="leads-table"
      tableStyle="min-width: 100%; width: 100%;"
      style="width: 100%;"
    >            <template #empty>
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

            <Column field="status" header="Status" sortable>
                <template #body="{ data }">
                    <div class="status-cell">
                        <span :class="['status-badge', `status-${data.status.toLowerCase()}`]">
                            {{ data.status }}
                        </span>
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
                            @click="handleViewLead(data)"
                        />
                        <Button 
                            icon="pi pi-pencil" 
                            class="p-button-rounded p-button-success p-button-sm"
                            v-tooltip="'Edit Lead'"
                            @click="handleEditLead(data)"
                        />
                    </div>
                </template>
            </Column>
        </DataTable>
    </div>
</template>

<style scoped>
.datatable-container {
  width: 100%;
  min-width: 100%;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  box-sizing: border-box;
}

.table-header {
  padding: 1rem;
  border-bottom: 1px solid #e9ecef;
  background-color: #f8f9fa;
  width: 100%;
  box-sizing: border-box;
}

.header-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  width: 100%;
}

.search-container {
  flex: 1;
  display: flex;
  justify-content: flex-start;
  min-width: 0;
}

.search-input {
  width: 300px;
  max-width: 100%;
}

.refresh-btn {
  flex-shrink: 0;
}

.leads-table {
  border: none;
  width: 100% !important;
  min-width: 100% !important;
}

.leads-table :deep(.p-datatable) {
  width: 100% !important;
}

.leads-table :deep(.p-datatable-wrapper) {
  width: 100% !important;
}

.leads-table :deep(.p-datatable-table) {
  width: 100% !important;
  table-layout: auto;
}

.leads-table :deep(.p-datatable-thead) {
  width: 100% !important;
}

.leads-table :deep(.p-datatable-tbody) {
  width: 100% !important;
}

.company-cell,
.person-cell,
.email-cell,
.status-cell {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}.email-link {
  color: #007bff;
  text-decoration: none;
}

.email-link:hover {
  text-decoration: underline;
}

.status-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.status-new {
  background-color: #e3f2fd;
  color: #1565c0;
}

.status-contacted {
  background-color: #fff3e0;
  color: #ef6c00;
}

.status-qualified {
  background-color: #f3e5f5;
  color: #7b1fa2;
}

.status-proposal {
  background-color: #e8f5e8;
  color: #2e7d32;
}

.status-negotiation {
  background-color: #fff8e1;
  color: #f57f17;
}    .action-buttons {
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
        .header-actions {
            flex-direction: column;
            align-items: stretch;
        }

        .search-container {
            justify-content: stretch;
        }

        .search-input {
            width: 100%;
        }
    }
</style>
