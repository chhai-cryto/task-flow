<script setup>
defineProps({
  task: { type: Object, required: true },
})

const { updateStatus } = useTasks()
</script>

<template>
  <article class="card flex flex-col">
    <div class="flex items-start justify-between gap-3">
      <h3 class="font-semibold">{{ task.title }}</h3>
      <span class="shrink-0 rounded-full px-3 py-1 text-xs font-medium" :class="priorityClasses[task.priority]">
        {{ task.priority }}
      </span>
    </div>

    <p class="mt-2 flex-1 text-sm text-slate-500">{{ task.description }}</p>

    <div class="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-sm">
      <span class="text-slate-500">Due: {{ formatDate(task.dueDate) }}</span>
      <select
        :value="task.status"
        :aria-label="`Status of ${task.title}`"
        class="cursor-pointer rounded-full px-3 py-1 text-xs font-medium"
        :class="statusClasses[task.status]"
        @change="updateStatus(task.id, $event.target.value)"
      >
        <option v-for="item in STATUSES" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>
  </article>
</template>