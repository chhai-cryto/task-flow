<script setup>
defineProps({
  tasks: { type: Array, required: true },
})
</script>

<template>
  <div v-if="tasks.length" class="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-3">
    <TaskCard v-for="task in tasks" :key="task.id" :task="task" />
  </div>
  <p v-else class="card text-center text-slate-500">No tasks match your search or filters.</p>
</template>