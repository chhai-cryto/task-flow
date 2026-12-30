<script setup>
const search = defineModel('search', { type: String })
const status = defineModel('status', { type: String })
const priority = defineModel('priority', { type: String })
</script>

<template>
  <div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
    <input v-model="search" type="search" placeholder="Search by title..." aria-label="Search by title" class="field">

    <select v-model="status" aria-label="Filter by status" class="field">
      <option value="">All statuses</option>
      <option v-for="item in STATUSES" :key="item" :value="item">{{ item }}</option>
    </select>

    <select v-model="priority" aria-label="Filter by priority" class="field">
      <option value="">All priorities</option>
      <option v-for="item in PRIORITIES" :key="item" :value="item">{{ item }}</option>
    </select>
  </div>
</template>