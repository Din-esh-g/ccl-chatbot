<!-- File: src/pages/ClauseDetail.vue -->
<template>
    <div class="min-h-screen bg-gray-100 p-6">
      <div class="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
        <h1 class="text-2xl font-bold mb-2 text-blue-700">{{ clause.topic }}</h1>
        <p class="text-sm italic text-gray-600 mb-2">Purpose: {{ clause.generalPurpose }}</p>
        <p class="text-gray-800 whitespace-pre-line">{{ clause.recommendedClause }}</p>
        <router-link to="/" class="inline-block mt-4 text-blue-600 hover:underline">← Back to list</router-link>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  
  const route = useRoute();
  const clause = ref({});
  
  const allClauses = [
    {
      id: 1,
      topic: 'No Publicity',
      generalPurpose: "Prohibits use of a party's name, marks or logo by counterparty without consent",
      recommendedClause:
        'Provider shall not use the name, trademarks, or logos of Difi Org or its affiliates in publicity releases...',
    },
    {
      id: 2,
      topic: 'Assignment',
      generalPurpose: "Restricts a party's right to assign or transfer...",
      recommendedClause:
        'Provider may not assign any of its rights or delegate or subcontract...',
    },
    // Add more clauses here or fetch from an API
  ];
  
  onMounted(() => {
    const clauseId = parseInt(route.params.id, 10);
    clause.value = allClauses.find(c => c.id === clauseId) || {};
  });
  </script>
  