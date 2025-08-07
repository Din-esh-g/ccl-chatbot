<template>
  <div class="flex flex-col min-h-screen">
    <!-- Navbar Component -->
    <Navbar />

    <!-- Main Content -->
    <main class="flex-1">
      <div class="max-w-7xl mx-auto p-6">
        <router-view/>
      </div>
    </main>

    <!-- Footer -->
    <footer class="bg-purple-200 text-purple-800 mt-auto" style="text-align: center; margin-top: 15%;">
      <div class="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center">
        <div class="space-y-2">
          <p class="text-sm">&copy; 2025 DiFi Contract Clause Library. All rights reserved.</p>
          <p class="text-sm">Powered by Vue.js & .NET Core</p>
          <p class="text-sm">
            Contact: 
            <a href="mailto:dineshg822@gmail.com" 
               class="hover:text-purple-600 transition-colors duration-200">
              dineshg822@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script >
import Navbar from './views/Navbar.vue'

import analyticsService from '@/services/analytics';

export default {
  name: 'App',
  components: {
    Navbar
  },
  mounted() {
    analyticsService.collectAndSendAnalytics();
  }
};
</script>


<style>
body {
  margin: 0;
}


/* Keep global styles here */
.hover-scale {
  transition: transform 0.2s ease-in-out;
}
.hover-scale:hover {
  transform: scale(1.05);
}

.min-h-screen {
  min-height: 95vh;
}

.font-semibold {
  font-weight: 600;
}
</style>