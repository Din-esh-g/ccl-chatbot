<template>
    <div class="clause-importer">
      <div 
        class="drop-zone"
        :class="{ 'active': isDragActive, 'has-file': selectedFile }"
        @dragover.prevent="handleDragOver"
        @dragleave.prevent="handleDragLeave"
        @drop.prevent="handleDrop"
        @click="triggerFileInput"
      >
        <div v-if="!selectedFile" class="drop-instructions">
          <p>Drag and drop your file here</p>
          <p>or</p>
          <p>Click to select a file</p>
          <p class="supported-files">Supported formats: .xlsx, .docx</p>
        </div>
        <div v-else class="file-info">
          <p>Selected file:</p>
          <p class="file-name">{{ selectedFile.name }}</p>
        </div>
        <input 
          type="file" 
          ref="fileInput" 
          @change="handleFileSelect" 
          accept=".xlsx, .docx"
          class="hidden-input"
        >
      </div>
  
      <div class="upload-controls">
        <button 
          @click="uploadFile" 
          :disabled="!selectedFile || isUploading"
          class="upload-button"
        >
          {{ isUploading ? 'Processing...' : 'Upload Clauses' }}
        </button>
      </div>
  
      <div v-if="message" class="message" :class="messageType">
        {{ message }}
      </div>
  
      <div v-if="results" class="results">
        <h3>Import Results:</h3>
        <p>Clauses imported: {{ results.importedCount }}</p>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue';
  import axios from 'axios';
import { BASE_URL } from '../constant.js';
  
  const selectedFile = ref(null);
  const isUploading = ref(false);
  const isDragActive = ref(false);
  const message = ref('');
  const messageType = ref('');
  const results = ref(null);
  const fileInput = ref(null);
  
  const triggerFileInput = () => {
    fileInput.value.click();
  };
  
  const handleFileSelect = (event) => {
    const files = event.target.files;
    if (files.length > 0) {
      selectedFile.value = files[0];
    }
  };
  
  const handleDragOver = () => {
    isDragActive.value = true;
  };
  
  const handleDragLeave = () => {
    isDragActive.value = false;
  };
  
  const handleDrop = (event) => {
    isDragActive.value = false;
    const files = event.dataTransfer.files;
    if (files.length > 0) {
      const validExtensions = ['.xlsx', '.docx'];
      const fileExtension = files[0].name.split('.').pop().toLowerCase();
      
      if (validExtensions.includes(`.${fileExtension}`)) {
        selectedFile.value = files[0];
      } else {
        message.value = 'Invalid file type. Please upload an Excel or Word file.';
        messageType.value = 'error';
      }
    }
  };
  
  const uploadFile = async () => {
    if (!selectedFile.value) return;
  
    const formData = new FormData();
    formData.append('file', selectedFile.value);
  
    try {
      isUploading.value = true;
      message.value = 'Processing file...';
      messageType.value = 'info';
  
      const response = await axios.post(BASE_URL+'api/FileUpload/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
  
      results.value = response.data;
      message.value = 'File processed successfully!';
      messageType.value = 'success';
    } catch (error) {
      console.error('Upload error:', error);
      message.value = error.response?.data || 'An error occurred during upload';
      messageType.value = 'error';
    } finally {
      isUploading.value = false;
      selectedFile.value = null;
    }
  };
  </script>
  
  <style scoped>
  .clause-importer {
    max-width: 600px;
    margin: 2rem auto;
    padding: 2rem;
    background-color: #ffffff;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  .drop-zone {
    border: 2px dashed #cccccc;
    border-radius: 8px;
    padding: 2rem;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
    background-color: #f8f9fa;
  }
  
  .drop-zone.active {
    border-color: #42b983;
    background-color: rgba(66, 185, 131, 0.1);
  }
  
  .drop-zone.has-file {
    border-color: #2196f3;
    background-color: rgba(33, 150, 243, 0.1);
  }
  
  .drop-instructions {
    color: #666;
    font-size: 1rem;
  }
  
  .supported-files {
    font-size: 0.875rem;
    color: #999;
    margin-top: 0.5rem;
  }
  
  .file-info {
    color: #2196f3;
    font-weight: 500;
  }
  
  .file-name {
    font-size: 0.9rem;
    margin-top: 0.5rem;
    word-break: break-all;
  }
  
  .hidden-input {
    display: none;
  }
  
  .upload-controls {
    margin-top: 1.5rem;
    text-align: center;
  }
  
  .upload-button {
    padding: 0.75rem 1.5rem;
    background-color: #42b983;
    color: white;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 1rem;
    transition: background-color 0.3s ease;
  }
  
  .upload-button:hover:not(:disabled) {
    background-color: #3aa876;
  }
  
  .upload-button:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
  
  .message {
    margin-top: 1.5rem;
    padding: 1rem;
    border-radius: 4px;
    font-size: 0.9rem;
  }
  
  .message.info {
    background-color: #e8f4fc;
    color: #2c6590;
  }
  
  .message.success {
    background-color: #e8f6ef;
    color: #2c9065;
  }
  
  .message.error {
    background-color: #fce8e8;
    color: #902c2c;
  }
  
  .results {
    margin-top: 1.5rem;
    padding: 1rem;
    background-color: #f5f5f5;
    border-radius: 4px;
    font-size: 0.9rem;
  }
  </style>