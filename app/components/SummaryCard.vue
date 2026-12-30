<script setup>
defineProps({
  title: { type: String, required: true },
  count: { type: Number, required: true },
  color: { type: String, default: 'text-slate-900' },
})
</script>

<template>
  <div class="rounded-xl bg-white p-5 shadow-sm">
    <p class="text-sm text-slate-500">{{ title }}</p>
    <p class="mt-2 text-3xl font-bold" :class="color">{{ count }}</p>
  </div>
</template>