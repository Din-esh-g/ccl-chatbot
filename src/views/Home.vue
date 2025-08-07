<template>
    <div class="search-container">
<div class="ai-powered-message" style="display: flex; align-items: center; gap: 0.75rem; color: #646cff; font-size: 0.95rem; margin-top: 1rem; padding: 0.75rem 1.25rem;">
  <span class="ai-icon">⚡</span>
  <span>AI-Powered Search</span>
  <span class="ai-icon">
  <span class="ai-icon">🤖</span>
</span>
</div>
      <div class="search-box">
        <input 
          type="text" 
          v-model="query" 
          placeholder="Search contract clauses..."
          @keyup.enter="search"
          class="search-input"
        />
        <button @click="search" class="search-button">
          <span class="button-text">Search</span>
          <span class="button-icon">🔍</span>
        </button>
      </div>
  
      <div class="show-all-link">
        <a href="#" @click.prevent="fetchAllClauses">Show All Existing Clauses</a>
      </div>
  
      <div v-if="isLoading" class="loading">
        <div class="spinner"></div>
        Searching clauses...
      </div>
  
      <div v-if="errorMessage" class="error-message">
        ⚠️ {{ errorMessage }}
      </div>
  
      <div v-if="showNoResults" class="no-results">
        <div class="no-results-icon">😞</div>
        <h3>No matching clauses found</h3>
        <p>Try using different keywords or more specific terms</p>
      </div>
  
      <div class="results-grid">
        <div 
          v-for="clause in results" 
          :key="clause.clauseId"
          class="result-card"
        >
          <div class="card-header">
            <h3 class="topic">{{ clause.clauseText }}</h3>
            <div class="action-buttons">
              <button @click.stop="openAIModal(clause)" class="edit-button" title="Edit with AI">
                ✏️
              </button>
              <button @click.stop="copyContent(clause)" class="copy-button" title="Copy all">
                📋
              </button>
            </div>
          </div>
  
          <div class="card-section">
            <div class="section-header">
              <span class="section-label">Description</span>
              <button 
                @click.stop="copyContent(clause.description)"
                class="copy-icon"
              >
                ⎘
              </button>
            </div>
            <p class="section-content">{{ clause.description }}</p>
          </div>
  
          <div class="card-section">
            <div class="section-header">
              <span class="section-label">Details</span>
              <button 
                @click.stop="copyContent(clause.details)"
                class="copy-icon"
              >
                ⎘
              </button>
            </div>
            <p class="section-content">{{ clause.details }}</p>
          </div>
        </div>
      </div>
  
      <div v-if="showCopiedFeedback" class="copied-feedback">
        ✓ Copied to clipboard
      </div>
  
      <!-- AI Modal -->
      <div v-if="showAIModal" class="ai-modal-overlay" @click.self="closeAIModal">
        <div class="ai-modal">
          <div class="modal-header">
            <h3>AI Clause Editor</h3>
            <button @click="closeAIModal" class="close-modal-btn">×</button>
          </div>
  
          <div class="modal-body">
            <div v-if="!aiResponse" class="prompt-section">
              <h4>Edit Instructions</h4>
              <textarea
                v-model="userPrompt"
                placeholder="Example: 'Make this clause more specific about payment terms...'"
                class="prompt-input"
                rows="4"
              ></textarea>
            </div>
  
            <div v-if="aiResponse" class="response-section">
              <div class="response-header">
                <h4>Generated Clause</h4>
                <div class="response-meta">
                  <span class="model-info">Powered by GPT-4</span>
                  <button @click="toggleEditPrompt" class="edit-prompt-btn">
                    {{ showPromptEditor ? 'Hide' : 'Edit Prompt' }}
                  </button>
                </div>
              </div>
  
              <div v-if="showPromptEditor" class="prompt-editor">
                <textarea
                  v-model="userPrompt"
                  placeholder="Adjust your instructions..."
                  class="prompt-input"
                  rows="3"
                ></textarea>
              </div>
  
              <div class="generated-content">
                <pre>{{ aiResponse }}</pre>
              </div>
            </div>
  
            <div class="modal-actions">
              <template v-if="!aiResponse">
                <button 
                  @click="generateWithAI" 
                  class="action-btn generate-btn"
                  :disabled="!userPrompt || isGenerating"
                >
                  <span v-if="isGenerating" class="loading-dots">Generating</span>
                  <span v-else>Generate</span>
                </button>
                <button @click="closeAIModal" class="action-btn cancel-btn">
                  Cancel
                </button>
              </template>
  
              <template v-else>
                <div class="response-actions">
                  <button @click="copyAIContent" class="action-btn copy-btn">
                    📋 Copy
                  </button>
                  <button @click="regenerateResponse" class="action-btn regenerate-btn">
                    🔄 Regenerate
                  </button>
                  <button @click="closeAIModal" class="action-btn close-btn">
                    ✓ Done
                  </button>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed } from 'vue';
  import axios from 'axios';
  import { BASE_URL } from '../constant.js'; // Adjust the import path as necessary
  
  const query = ref('');
  const results = ref([]);
  const isLoading = ref(false);
  const errorMessage = ref('');
  const showCopiedFeedback = ref(false);
  const showAIModal = ref(false);
  const userPrompt = ref('');
  const aiResponse = ref('');
  const isGenerating = ref(false);
  const selectedClause = ref(null);
  const showPromptEditor = ref(false);
  
  const showNoResults = computed(() => {
    return !isLoading.value && results.value.length === 0 && query.value !== '';
  });
  
  async function search() {
    if (!query.value.trim()) return;
    
    try {
      isLoading.value = true;
      errorMessage.value = '';
      const response = await axios.post(BASE_URL+'api/search', {
        text: query.value
      });
      results.value = response.data;
    } catch (error) {
      errorMessage.value = error.response?.data || error.message;
      results.value = [];
    } finally {
      isLoading.value = false;
    }
  }
  
 // export const BASE_URL = 'http://96.244.52.91:8001/';

  async function fetchAllClauses() {
    try {
      isLoading.value = true;
      errorMessage.value = '';
      query.value = '';
      const response = await axios.get(BASE_URL+'api/search/clauses');
      results.value = response.data;
    } catch (error) {
      errorMessage.value = error.response?.data || error.message;
      results.value = [];
    } finally {
      isLoading.value = false;
    }
  }
  
  function copyContent(content) {
    let text = '';
    if (typeof content === 'object') {
      text = `Topic: ${content.clauseText}\nDescription: ${content.description}\nDetails: ${content.details}`;
    } else {
      text = content;
    }
    
    navigator.clipboard.writeText(text);
    showCopiedFeedback.value = true;
    setTimeout(() => {
      showCopiedFeedback.value = false;
    }, 2000);
  }
  
  function openAIModal(clause) {
    selectedClause.value = clause;
    showAIModal.value = true;
    userPrompt.value = '';
    aiResponse.value = '';
    showPromptEditor.value = false;
  }
  
  async function generateWithAI() {
    try {
      isGenerating.value = true;
      
      const response = await axios.post(BASE_URL+'api/search/generate-ai', {
        clause: selectedClause.value,
        prompt: userPrompt.value
      });
      aiResponse.value = response.data.content;
    } catch (error) {
      alert(`AI Generation failed: ${error.message}`);
    } finally {
      isGenerating.value = false;
    }
  }
  
  function regenerateResponse() {
    if (showPromptEditor.value) {
      generateWithAI();
    } else {
      aiResponse.value = '';
      generateWithAI();
    }
  }
  
  function toggleEditPrompt() {
    showPromptEditor.value = !showPromptEditor.value;
  }
  
  function copyAIContent() {
    navigator.clipboard.writeText(aiResponse.value);
    showCopiedFeedback.value = true;
    setTimeout(() => {
      showCopiedFeedback.value = false;
    }, 2000);
  }
  
  function closeAIModal() {
    showAIModal.value = false;
    selectedClause.value = null;
    userPrompt.value = '';
    aiResponse.value = '';
    showPromptEditor.value = false;
  }
  </script>
  
  <style scoped>
  .search-container {
    max-width: 800px;
    margin: 2rem auto;
    padding: 0 1rem;
  }
  
  .search-box {
    display: flex;
    gap: 1rem;
    margin-bottom: 1rem;
    position: relative;
  }
  
  .search-input {
    flex: 1;
    padding: 1rem 1.5rem;
    border: 2px solid #e3e8f7;
    border-radius: 12px;
    font-size: 1rem;
    transition: all 0.3s ease;
  }
  
  .search-input:focus {
    outline: none;
    border-color: #646cff;
    box-shadow: 0 2px 8px rgba(100, 108, 255, 0.1);
  }
  
  .search-button {
    padding: 0 2rem;
    background: #646cff;
    color: white;
    border: none;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    cursor: pointer;
    transition: transform 0.2s ease;
  }
  
  .search-button:hover {
    transform: translateY(-1px);
  }
  
  .show-all-link {
    text-align: center;
    margin-bottom: 2rem;
  }
  
  .show-all-link a {
    color: #646cff;
    text-decoration: none;
    font-size: 0.9rem;
    transition: all 0.3s ease;
  }
  
  .show-all-link a:hover {
    color: #535bf2;
    text-decoration: underline;
  }
  
  .results-grid {
    display: grid;
    gap: 1.5rem;
    margin-top: 2rem;
  }
  
  .result-card {
    background: white;
    border-radius: 12px;
    padding: 1.5rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  
  .result-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 12px rgba(0, 0, 0, 0.1);
  }
  
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  
  .topic {
    margin: 0;
    color: #1a1a1a;
    font-size: 1.3rem;
  }
  
  .action-buttons {
    display: flex;
    gap: 0.5rem;
  }
  
  .edit-button, .copy-button {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.2rem;
    opacity: 0.7;
    transition: opacity 0.2s ease;
  }
  
  .edit-button:hover, .copy-button:hover {
    opacity: 1;
  }
  
  .edit-button:hover {
    color: #646cff;
  }
  
  .card-section {
    margin-bottom: 1.5rem;
    padding: 1rem;
    background: #f8f9ff;
    border-radius: 8px;
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
  }
  
  .section-label {
    font-weight: 600;
    color: #646cff;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  .copy-icon {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.9rem;
    opacity: 0.5;
    padding: 0.2rem;
  }
  
  .copy-icon:hover {
    opacity: 1;
  }
  
  .loading {
    text-align: center;
    padding: 2rem;
    color: #646cff;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 3px solid #f3f3f3;
    border-top: 3px solid #646cff;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  
  .error-message {
    color: #dc3545;
    background-color: #f8d7da;
    padding: 1rem;
    border-radius: 4px;
    margin: 1rem 0;
  }
  
  .no-results {
    text-align: center;
    padding: 3rem;
    background: #f8f9ff;
    border-radius: 12px;
    margin-top: 2rem;
  }
  
  .copied-feedback {
    position: fixed;
    bottom: 20px;
    right: 20px;
    background: #646cff;
    color: white;
    padding: 0.8rem 1.5rem;
    border-radius: 8px;
    animation: slideIn 0.3s ease, fadeOut 0.3s ease 1.7s forwards;
  }
  
  .ai-modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
    backdrop-filter: blur(3px);
  }
  
  .ai-modal {
    background: white;
    border-radius: 16px;
    width: 90%;
    max-width: 700px;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
  
  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem;
    border-bottom: 1px solid #eee;
  }
  
  .close-modal-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    color: #666;
    padding: 0 0.5rem;
  }
  
  .close-modal-btn:hover {
    color: #333;
  }
  
  .modal-body {
    padding: 1.5rem;
    flex-grow: 1;
    overflow-y: auto;
  }
  
  .prompt-input {
    width: 100%;
    padding: 1rem;
    border: 2px solid #e3e8f7;
    border-radius: 8px;
    font-family: inherit;
    font-size: 0.95rem;
    line-height: 1.5;
    margin-bottom: 1.5rem;
    transition: border-color 0.2s ease;
  }
  
  .prompt-input:focus {
    outline: none;
    border-color: #646cff;
    box-shadow: 0 0 0 3px rgba(100, 108, 255, 0.1);
  }
  
  .response-section {
    background: #f8f9ff;
    border-radius: 8px;
    padding: 1.5rem;
  }
  
  .response-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
  }
  
  .response-meta {
    display: flex;
    align-items: center;
    gap: 1rem;
  }
  
  .model-info {
    font-size: 0.85rem;
    color: #666;
  }
  
  .edit-prompt-btn {
    background: none;
    border: none;
    color: #646cff;
    cursor: pointer;
    font-size: 0.85rem;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
  }
  
  .edit-prompt-btn:hover {
    background: rgba(100, 108, 255, 0.1);
  }
  
  .generated-content {
    background: white;
    border: 1px solid #eee;
    border-radius: 6px;
    padding: 1rem;
    margin-top: 1rem;
    max-height: 300px;
    overflow-y: auto;
  }
  
  .generated-content pre {
    margin: 0;
    white-space: pre-wrap;
    font-family: inherit;
    line-height: 1.5;
  }
  
  .modal-actions {
    margin-top: 1.5rem;
    display: flex;
    gap: 1rem;
    justify-content: flex-end;
  }
  
  .action-btn {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.2s ease;
  }
  
  .generate-btn {
    background: #646cff;
    color: white;
  }
  
  .generate-btn:disabled {
    background: #ddd;
    cursor: not-allowed;
  }
  
  .copy-btn {
    background: #4CAF50;
    color: white;
  }
  
  .regenerate-btn {
    background: #FFC107;
    color: black;
  }
  
  .close-btn {
    background: #646cff;
    color: white;
  }
  
  @keyframes slideIn {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
  
  @keyframes fadeOut {
    to { opacity: 0; }
  }
  
  @media (max-width: 768px) {
    .search-box {
      flex-direction: column;
    }
    
    .search-button {
      justify-content: center;
      padding: 1rem;
    }
    
    .result-card {
      padding: 1rem;
    }
    
    .ai-modal {
      width: 95%;
      max-height: 85vh;
    }
    
    .modal-body {
      padding: 1rem;
    }
    
    .action-btn {
      padding: 0.75rem 1rem;
      font-size: 0.9rem;
    }

    .ai-powered-message {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: #646cff;
  font-size: 0.95rem;
  margin-bottom: 1rem;
  padding: 0.75rem 1.25rem;
  background: rgba(100, 108, 255, 0.1);
  border-radius: 8px;
  border: 1px solid rgba(100, 108, 255, 0.2);
  width: fit-content;
}

.ai-powered-message .ai-icon {
  display: flex;
  font-size: 1.25rem;
}

/* For a more professional icon, you could use an SVG instead */
.ai-powered-message .ai-icon svg {
  width: 20px;
  height: 20px;
  fill: #646cff;
}
  }
  </style>