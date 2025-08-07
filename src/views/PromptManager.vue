<template>
  <div class="prompt-manager">
    <h1>Prompt Manager</h1>

    <div class="table-header">
      <h5>Manage Your Prompts</h5>
      <Button icon="pi pi-plus" label="Add Prompt" class="p-button-success" @click="openAddPrompt" />
    </div>

    <div v-if="isLoading">Loading prompts...</div>
    <DataTable
      v-else
      :value="promptManager"
      :paginator="true"
      :rows="10"
      :rowsPerPageOptions="[5,10,20]"
      dataKey="promptId"
      responsiveLayout="scroll"
      class="p-datatable-sm p-datatable-gridlines"
    >
      <Column 
        field="name" 
        sortable 
        header="Prompt Name" 
        :filter="true"
        :headerStyle="{ textAlign: 'center' }"
        :filterPlaceholder="'Search by name'"
        :filterMatchMode="'contains'"
        style="min-width: 20%;"
      />
      <Column 
        field="description" 
        sortable 
        header="Description" 
        :filter="true"
        :headerStyle="{ textAlign: 'center' }"
        style="min-width: 20%;"
      />
      <Column 
        field="content" 
        sortable 
        header="Content" 
        :filter="true"
        :headerStyle="{ textAlign: 'center' }"
        style="min-width: 20%;"
      />
      <Column 
        field="createdAt" 
        sortable 
        header="Created Date" 
        :filter="true"
        :headerStyle="{ textAlign: 'center' }"
        style="min-width: 20%;"
      />
      <Column 
        field="updatedAt" 
        sortable 
        header="Updated Date" 
        :filter="true"
        :headerStyle="{ textAlign: 'center' }"
        style="min-width: 20%;"
      />
      <Column header="Actions" :style="{ width: '160px' }">
        <template #body="slotProps">
          <div class="actions">
            <Button
              icon="pi pi-pencil"
              class="p-button-rounded p-button-text p-button-info"
              @click="editPrompt(slotProps.data)"
              aria-label="Edit"
            />
            <Button
              icon="pi pi-trash"
              class="p-button-rounded p-button-text p-button-danger"
              @click="deletePrompt(slotProps.data)"
              aria-label="Delete"
            />
          </div>
        </template>
      </Column>
    </DataTable>

    <div style="padding: 1rem; margin-top: 1rem;">
      <PromptForm
        v-if="showDialog"
        :visible="showDialog"
        :promptData="selectedPrompt"
        @save="savePrompt"
        @cancel="closeDialog"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';
import PromptForm from './PromptForm.vue';
import { BASE_URL } from '../constant.js';

const API_URL = `${BASE_URL}api/Prompts`;

const promptManager = ref([]);
const isLoading = ref(true);
const showDialog = ref(false);
const selectedPrompt = ref(null);

const fetchPrompts = async () => {
  try {
    const response = await axios.get(API_URL);
    console.log('Raw API response:', response.data);
    console.log('Property names of first item:', Object.keys(response.data[0] || {}));
    if (response.status !== 200) {
      throw new Error(`API error: Status ${response.status}`);
    }
    if (!Array.isArray(response.data)) {
      throw new Error('Invalid data format: Expected an array');
    }
    promptManager.value = response.data.map(p => ({
      ...p,
    //  createdAt: safeDateParse(p.createdAt) ?.toLocaleDateString('en-US', { dateStyle: 'medium' }) : 'N/A',
      createdAt: safeDateParse(p.createdAt)?.toLocaleDateString('en-US', { 
  dateStyle: 'medium' 
}) || 'N/A',

updatedAt: safeDateParse(p.updatedAt)?.toLocaleDateString('en-US', { 
  dateStyle: 'medium' 
}) || 'N/A',

  
    //  updatedAt: p.updatedAt ? new Date(p.updatedAt).toLocaletoLocaleDateStringString('en-US', { dateStyle: 'medium' }) : 'N/A',
    }));
    console.log('Mapped promptManager:', promptManager.value);
  } catch (error) {
    console.error('Error fetching prompts:', error);
    alert('Failed to load prompts. Check console for details.');
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchPrompts();
});

// Add this helper function
const safeDateParse = (dateString) => {
  const date = new Date(dateString);
  return isNaN(date) ? null : date;
};
const openAddPrompt = () => {
  selectedPrompt.value = null;
  showDialog.value = true;
};

const editPrompt = (prompt) => {
  selectedPrompt.value = { ...prompt };
  showDialog.value = true;
};

const deletePrompt = async (prompt) => {
  if (confirm(`Are you sure you want to delete prompt "${prompt.name}"?`)) {
    try {
      await axios.delete(`${API_URL}/${prompt.promptId}`);
      promptManager.value = promptManager.value.filter(p => p.promptId !== prompt.promptId);
    } catch (error) {
      console.error('Error deleting prompt:', error);
      alert('Failed to delete prompt.');
    }
  }
};

const savePrompt = async (formValue) => {
  try {
    if (selectedPrompt.value) {
      await axios.put(`${API_URL}/${formValue.promptId}`, formValue);
      const index = promptManager.value.findIndex(p => p.promptId === formValue.promptId);
      if (index !== -1) {
        promptManager.value[index] = {
          ...formValue,
          createdAt: promptManager.value[index].createdAt,
          updatedAt: new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }),
        };
      }
    } else {
      await axios.post(API_URL, formValue);
      await fetchPrompts();
    }
    showDialog.value = false;
  } catch (error) {
    console.error('Error saving prompt:', error);
    alert('Failed to save prompt.');
  }
};

const closeDialog = () => {
  showDialog.value = false;
};
</script>

<style scoped>
/* Base styles */
.prompt-manager {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 2.5rem;
  border-bottom: 3px solid #3498db;
  padding-bottom: 0.5rem;
}


.table-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background-color: #f8f9fa;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.table-header h5 {
  color: #2c3e50;
  margin: 0;
  font-size: 1.2rem;
}


.p-datatable {
  background: white;
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  position: relative;
  z-index: 1;
}

.p-datatable :deep(.p-datatable-thead) tr th {
  background-color: #2c3e50;
  color: white !important;
  font-weight: 600;
  padding: 1rem;
}

.p-datatable :deep(.p-datatable-tbody) tr td {
  padding: 0.8rem 1rem;
  vertical-align: top;
}

.p-datatable :deep(.p-paginator) {
  background-color: #f8f9fa;
  border: none;
  padding: 1rem;
}


.actions {
  display: flex;
  gap: 0.5rem;
}


div[v-if="isLoading"] {
  padding: 2rem;
  text-align: center;
  color: #666;
  font-style: italic;
  background-color: rgba(255,255,255,0.9);
  border-radius: 6px;
  margin: 1rem 0;
}


.p-datatable :deep(.p-datatable-tbody) tr {
  transition: background-color 0.2s;
}

.p-datatable :deep(.p-datatable-tbody) tr:hover {
  background-color: #f8f9fa !important;
  cursor: pointer;
}
:deep(.p-column-header-content) {
  justify-content: center !important;
}


.p-button-success {
  margin-left: auto;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .prompt-manager {
    padding: 1rem;
  }
  
  .table-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .p-datatable {
    overflow-x: auto;
  } 
}
</style>