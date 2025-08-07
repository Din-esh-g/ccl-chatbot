<template>
  <div class="prompt-form-container">
    <Dialog :visible="visible" :modal="true" :closable="false" :style="{ width: '40rem', height: '40rem', border: '3px solid #3498db', backgroundColor: '#f8fafb' }" @hide="onCancel">
      <template #header>
        <h3 style="text-align: center; margin-left: 35%;">{{ isEdit ? 'Edit Prompt' : 'Add New Prompt' }}</h3>
      </template>

      <form @submit.prevent="onSubmit" class="prompt-form">
        <div class="p-field">
          <label for="name">Prompt Name</label>
          <InputText id="name" v-model="form.name" required />
        </div>

        <div class="p-field" v-if="isEdit">
          <label for="promptId">Prompt Id</label>
          <InputText id="promptId" v-model="form.promptId" disabled />
        </div>

        <div class="p-field">
          <label for="description">Description</label>
          <Textarea id="description" v-model="form.description" rows="5" cols="2" />
        </div>

        <div class="p-field">
          <label for="content">Content</label>
          <Textarea id="content" v-model="form.content" rows="5" required />
        </div>

        <div class="dialog-footer">
          <Button label="Cancel" icon="pi pi-times" class="p-button-text" @click="onCancel" />
          <Button label="Save" icon="pi pi-check" type="submit" />
        </div>
      </form>
    </Dialog>
  </div>
</template>

<script>
import { ref, watch, reactive } from 'vue';

export default {
  name: 'PromptForm',
  props: {
    visible: Boolean,
    promptData: Object,
  },
  emits: ['save', 'cancel'],
  setup(props, { emit }) {
    const form = reactive({
      promptId: '',
      name: '',
      description: '',
      content: '',
    });

    const isEdit = ref(false);

    watch(() => props.promptData, (newVal) => {
      if (newVal) {
        isEdit.value = true;
        Object.assign(form, newVal);
      } else {
        isEdit.value = false;
        form.promptId = '';
        form.name = '';
        form.description = '';
        form.content = '';
      }
    }, { immediate: true });

    const onSubmit = () => {
      emit('save', { ...form });
    };

    const onCancel = () => {
      emit('cancel');
    };

    return { form, isEdit, onSubmit, onCancel };
  }
};
</script>

<style scoped>
/* Dialog container styling */
:deep(.p-dialog) {
  border: 2px solid #3498db !important;
  border-radius: 8px !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15) !important;
  overflow: visible; /* Changed to visible to prevent border clipping */
}

/* Dialog header styling */
:deep(.p-dialog .p-dialog-header) {
  background-color: #3498db;
  border-bottom: 2px solid #2980b9;
  padding: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
}

/* Hide any potential close button or other header elements */
:deep(.p-dialog .p-dialog-header .p-dialog-header-close) {
  display: none !important; /* Hide close button since closable=false */
}

/* Header title styling */
:deep(.p-dialog .p-dialog-header h3) {
  color: white !important;
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
  padding: 0; /* Removed padding to rely on flexbox centering */
}

/* Input field styling (for InputText) */
:deep(.p-inputtext) {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ced4da !important;
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #ffffff;
  box-sizing: border-box;
}

/* Textarea styling */
:deep(.p-textarea) {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ced4da !important;
  border-radius: 4px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #ffffff;
  min-height: 120px;
  resize: vertical;
  box-sizing: border-box;
}

/* Focus state for both input and textarea */
:deep(.p-inputtext:focus),
:deep(.p-textarea:focus) {
  border-color: #3498db !important;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2) !important;
}

/* Button styling */
:deep(.p-button) {
  min-width: 100px;
  padding: 0.75rem 1.25rem;
  border-radius: 4px;
  transition: all 0.3s ease;
  font-weight: 600;
}

/* Primary button (Save) */
:deep(.p-button:not(.p-button-text)) {
  background: #3498db !important;
  border: 1px solid #3498db !important;
  color: white !important;
}

:deep(.p-button:not(.p-button-text):hover) {
  background: #2980b9 !important;
  border-color: #2980b9 !important;
  transform: translateY(-1px);
}

/* Text button (Cancel) */
:deep(.p-button.p-button-text) {
  color: #6c757d !important;
  background: transparent !important;
  border: 1px solid transparent !important;
}

:deep(.p-button.p-button-text:hover) {
  color: #3498db !important;
  background: rgba(52, 152, 219, 0.1) !important;
}

/* Dialog content styling */
:deep(.p-dialog .p-dialog-content) {
  padding: 1.5rem;
  background-color: #f8fafb;
}

/* Form container styling */
.prompt-form {
  background: white;
  border: 1px solid #dee2e6;
  border-radius: 6px;
  padding: 1.5rem;
  margin: 0.5rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

/* Field labels */
.p-field label {
  font-weight: 600;
  margin-bottom: 0.5rem;
  display: block;
  color: #495057;
  font-size: 0.95rem;
}

/* Dialog footer styling */
.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #dee2e6;
}

/* Enhanced z-index and overlay */
:deep(.p-dialog) {
  z-index: 1001 !important;
}

:deep(.p-dialog-mask) {
  z-index: 1000 !important;
  background-color: rgba(0, 0, 0, 0.5) !important;
  backdrop-filter: blur(2px);
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .prompt-form {
    margin: 0;
    padding: 1rem;
  }
  
  :deep(.p-dialog) {
    width: 95% !important;
  }
  
  :deep(.p-button) {
    width: 100%;
  }
}
</style>