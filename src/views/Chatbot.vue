<template>
  <div class="chat-container">
    <!-- <div class="chat-header">
      <div class="header-content">
        <div class="bot-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 16v5h-2v-5H5v-2h14v2h-6ZM12 2c3.315 0 6 2.685 6 6s-2.685 6-6 6-6-2.685-6-6 2.685-6 6-6Z"/>
          </svg>
        </div>
        <div class="header-text">
          <h1>Contract Clause Library (CCL)</h1>
          <p>AI-Powered Contract Clause Search Assistant</p>
        </div>
      </div>
    </div> -->

    <div class="chat-messages" ref="messagesContainer">
      <div class="message welcome-message">
        <div class="message-content">
          <strong>Welcome to CCL Chat!</strong><br><br>
          I can help you with:<br>
          • Searching contract clauses<br>
          • Explaining legal terms<br>        
          Start by typing your question or request below.
        </div>
      </div>

      <!-- <div v-for="(msg, index) in messages" :key="index" :class="['message', msg.role]"> -->
<div v-for="(msg, index) in messages" 
             :key="index" 
             :class="['message', msg.role]"
             :style="{ transitionDelay: `${index * 50}ms` }">

        <div class="message-icon">
          <svg v-if="msg.role === 'user'" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
          </svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 9V7c0-1.1-.9-2-2-2h-3c0-1.66-1.34-3-3-3S9 3.34 9 5H6c-1.1 0-2 .9-2 2v2c-1.66 0-3 1.34-3 3s1.34 3 3 3v4c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2v-4c1.66 0 3-1.34 3-3s-1.34-3-3-3zM7.5 11.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5S9.83 13 9 13s-1.5-.67-1.5-1.5zM16 17H8v-2h8v2zm-1-4c-.83 0-1.5-.67-1.5-1.5S14.17 10 15 10s1.5.67 1.5 1.5S15.83 13 15 13z"/>
          </svg>
        </div>
        <div class="message-content">
          <div class="message-header">
            <span class="role-label">{{ msg.role === 'user' ? 'You' : 'CCL Assistant' }}</span>
            <button v-if="msg.role === 'assistant'" @click="copyToClipboard(msg.content)" class="copy-button">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
              </svg>
            </button>
          </div>
          <div class="message-text" v-html="formatMessage(msg.content)"></div>
          <div v-if="msg.relevantClauses" class="references">
            <div class="reference" v-for="clause in msg.relevantClauses" :key="clause.ClauseId">
              <strong>{{ clause.ClauseText }}</strong>
              <p>{{ clause.Description }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- <div v-if="isProcessing" class="processing-indicator">
        <div class="loading-spinner"></div>
        <span>Searching clauses and generating response...</span>
      </div>
    </div> -->

    <!-- <div class="input-container">
      <textarea
        v-model="inputMessage"
        @keydown.enter.exact.prevent="sendMessage"
        placeholder="Type your question or request here..."
        rows="1"
        ref="textarea"
      ></textarea>
      <button @click="sendMessage" :disabled="isProcessing">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
        </svg>
      </button> -->


      <!-- Processing indicator -->
      <div v-if="isProcessing" class="processing-indicator">
        <div class="advanced-spinner"></div>
        <span>Searching clauses and generating response...</span>
      </div>
    </div>

    <div class="input-container">
      <div class="input-wrapper">
        <textarea
          v-model="inputMessage"
          @keydown.enter.exact.prevent="sendMessage"
          placeholder="Type your question or request here..."
          rows="1"
          ref="textarea"
          @input="adjustTextareaHeight"
          maxlength="500"
        ></textarea>
        <div class="input-controls">
          <span class="char-counter">{{ inputMessage.length }}/500</span>
          <button @click="sendMessage" :disabled="isProcessing" class="send-button">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
            </svg>
          </button>
        </div>
      </div>
    

    </div>
    
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted, onUpdated } from 'vue';
import axios from 'axios';
import { BASE_URL } from '@/constant';

const messages = ref([]);
const inputMessage = ref('');
const isProcessing = ref(false);
const messagesContainer = ref(null);
const textarea = ref(null);

onMounted(() => {
  adjustTextareaHeight();
});

onUpdated(() => {
  scrollToBottom();
});

const formatMessage = (text) => {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');
};

const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  } catch (err) {
    console.error('Failed to copy:', err);
  }
};

const adjustTextareaHeight = () => {
  if (textarea.value) {
    textarea.value.style.height = 'auto';
    textarea.value.style.height = `${textarea.value.scrollHeight}px`;
  }
};

const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

const sendMessage = async () => {
  const content = inputMessage.value.trim();
  if (!content || isProcessing.value) return;

  messages.value.push({ role: 'user', content });
  inputMessage.value = '';
  isProcessing.value = true;
  
  try {
    const response = await axios.post(BASE_URL+'api/Chat/chat', {
      messages: messages.value
    });

    messages.value.push({
      role: 'assistant',
      content: response.data.message,
      relevantClauses: response.data.relevantClauses
    });
  } catch (error) {
    console.error('Chat error:', error);
    messages.value.push({
      role: 'assistant',
      content: "⚠️ Sorry, I encountered an error. Please try again."
    });
  } finally {
    isProcessing.value = false;
    nextTick(() => {
      adjustTextareaHeight();
      scrollToBottom();
    });
  }
};
</script>

<style scoped>
.chat-container {
  display: flex;
  flex-direction: column;
  height: 80vh;
  max-width: 90%;
  margin: 0 auto;
  background: #f8f9fa;
  box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
}

.chat-header {
  background: linear-gradient(135deg, #2c3e50, #3498db);
  color: white;
  padding: 1.5rem;
  border-radius: 8px 8px 0 0;
}

.header-content {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.bot-icon svg {
  width: 40px;
  height: 40px;
}

.header-text h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.header-text p {
  margin: 0;
  font-size: 0.9rem;
  opacity: 0.9;
}

.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

.message {
  display: flex;
  gap: 1rem;
  max-width: 80%;
  padding: 1rem;
  border-radius: 12px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.message.user {
  margin-left: auto;
  background: #e3f2fd;
}

.message.assistant {
  margin-right: auto;
}

.message-icon svg {
  width: 32px;
  height: 32px;
  flex-shrink: 0;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.role-label {
  font-weight: 600;
  font-size: 0.9rem;
  color: #2c3e50;
}

.copy-button {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.copy-button:hover {
  opacity: 1;
}

.copy-button svg {
  width: 18px;
  height: 18px;
}

.message-text {
  white-space: pre-line;
  line-height: 1.6;
}

.message-text strong {
  color: #2c3e50;
}

.references {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.reference {
  margin-top: 0.8rem;
  font-size: 0.9rem;
}

.reference strong {
  display: block;
  margin-bottom: 0.3rem;
}

.processing-indicator {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem;
  color: #666;
  font-size: 0.9rem;
}

.loading-spinner {
  width: 24px;
  height: 24px;
  border: 3px solid #e0e0e0;
  border-top-color: #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.input-container {
  position: relative;
  padding: 1.5rem;
  border-top: 1px solid #eee;
  background: white;
}

textarea {
   box-sizing: border-box;
  width: calc(100% - 32px); /* Account for absolute positioned elements */
  padding: 12px 120px 12px 16px; /* More padding on right for controls */
  border: 2px solid #3498db;
  border-radius: 25px;
  resize: none;
  min-height: 48px;
  max-height: 150px;
  font-family: inherit;
  transition: all 0.2s;
}

textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.2);
}

button[disabled] {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-container button {
  position: absolute;
  right: 28px;
  bottom: 28px;
  transform: translateY(50%);
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
}

.input-container button svg {
  width: 24px;
  height: 24px;
  color: #3498db;
}

.welcome-message {
  background: #f0f4f8;
  border: 2px solid #3498db;
  max-width: 600px;
  margin: 0 auto;
  text-align: center;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
    border-radius: 0;
  }
  
  .message {
    max-width: 90%;
    padding: 0.8rem;
  }
  
  .header-text h1 {
    font-size: 1.2rem;
  }
  /* Message transition effects */
.message-fade-enter-active,
.message-fade-leave-active {
  transition: all 0.3s ease;
  transform: translateY(0);
}

.message-fade-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.message-fade-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Enhanced loading spinner */
.advanced-spinner {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  position: relative;
  animation: rotate 1s linear infinite;
}

.advanced-spinner::before {
  content: '';
  position: absolute;
  inset: 0px;
  border-radius: 50%;
  border: 3px solid #3498db;
  border-left-color: transparent;
  border-right-color: transparent;
  animation: rotate 0.5s linear infinite;
}

@keyframes rotate {
  0% { transform: rotate(0deg) }
  100% { transform: rotate(360deg) }
}

/* Improved input container */
.input-wrapper {
  position: relative;
  width: 100%;
}

.input-controls {
  position: absolute;
  right: 12px;
  bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.char-counter {
  font-size: 0.8rem;
  color: #666;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.send-button {
  background: #3498db;
  border: none;
  border-radius: 50%;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  width: 34px;
  height: 34px;
}

.send-button:hover {
  background: #2c3e50;
  transform: scale(1.05);
}

.send-button:active {
  transform: scale(0.95);
}

.send-button svg {
  width: 20px;
  height: 20px;
  color: white;
}

/* Enhanced message bubble shadows */
.message {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: box-shadow 0.2s;
}

.message:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

/* Better mobile handling */
@media (max-width: 768px) {
  .chat-container {
    height: 100vh;
    border-radius: 0;
  }
  
  .message {
    max-width: 95%;
    padding: 0.8rem;
  }
  
  .header-text h1 {
    font-size: 1.2rem;
  }
  
  .input-container {
    padding: 0.8rem;
  }
  
  .send-button {
    width: 30px;
    height: 30px;
    padding: 5px;
  }
  
  .char-counter {
    font-size: 0.7rem;
  }
}

/* Improved copy button feedback */
.copy-button {
  position: relative;
}

.copy-button::after {
  content: "Copy";
  position: absolute;
  top: -25px;
  left: 50%;
  transform: translateX(-50%);
  background: #2c3e50;
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 0.7rem;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
}

.copy-button:hover::after {
  opacity: 1;
}

/* Skeleton loading animation */
.processing-indicator {
  position: relative;
  overflow: hidden;
}

.processing-indicator::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent 0%,
    rgba(255, 255, 255, 0.6) 50%,
    transparent 100%
  );
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%) }
  100% { transform: translateX(100%) }
}
}
</style>