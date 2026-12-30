<script setup>
const menuItems = [
  { label: 'Dashboard', to: '/' },
  { label: 'Add Task', to: '/add-task' },
]
</script>

<template>
  <aside class="border-b border-slate-200 bg-white p-4 md:w-56 md:border-b-0 md:border-r">
    <nav class="flex gap-2 md:flex-col">
      <NuxtLink
        v-for="item in menuItems"
        :key="item.to"
        :to="item.to"
        class="rounded-lg px-4 py-2 font-medium hover:bg-indigo-50"
        exact-active-class="bg-indigo-100 text-indigo-700"
      >
        {{ item.label }}
      </NuxtLink>
    </nav>
  </aside>
</template>