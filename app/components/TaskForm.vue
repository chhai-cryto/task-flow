<script setup>
const { addTask } = useTasks()

const emptyForm = () => ({ title: '', description: '', dueDate: '', priority: '', status: 'Pending' })

const form = reactive(emptyForm())
const errors = reactive({})
const successMessage = ref('')

function validate() {
  errors.title = form.title.trim() ? '' : 'Title is required.'
  errors.dueDate = form.dueDate ? '' : 'Due date is required.'
  errors.priority = form.priority ? '' : 'Please choose a priority.'

  return !errors.title && !errors.dueDate && !errors.priority
}

function submitForm() {
  successMessage.value = ''
  if (!validate()) return

  addTask({ ...form, title: form.title.trim(), description: form.description.trim() })
  successMessage.value = `"${form.title.trim()}" was added successfully.`
  Object.assign(form, emptyForm())
}
</script>

<template>
  <form class="card space-y-4" novalidate @submit.prevent="submitForm">
    <p v-if="successMessage" role="status" class="rounded-lg bg-green-100 p-3 text-sm text-green-700">
      {{ successMessage }}
      <NuxtLink to="/" class="font-semibold underline">View dashboard</NuxtLink>
    </p>

    <div>
      <label for="title" class="mb-1 block text-sm font-medium">Title *</label>
      <input id="title" v-model="form.title" type="text" class="field">
      <p v-if="errors.title" class="mt-1 text-sm text-red-600">{{ errors.title }}</p>
    </div>

    <div>
      <label for="description" class="mb-1 block text-sm font-medium">Description</label>
      <textarea id="description" v-model="form.description" rows="3" class="field" />
    </div>

    <div>
      <label for="dueDate" class="mb-1 block text-sm font-medium">Due date *</label>
      <input id="dueDate" v-model="form.dueDate" type="date" class="field">
      <p v-if="errors.dueDate" class="mt-1 text-sm text-red-600">{{ errors.dueDate }}</p>
    </div>

    <div>
      <label for="priority" class="mb-1 block text-sm font-medium">Priority *</label>
      <select id="priority" v-model="form.priority" class="field">
        <option value="" disabled>Select priority</option>
        <option v-for="item in PRIORITIES" :key="item" :value="item">{{ item }}</option>
      </select>
      <p v-if="errors.priority" class="mt-1 text-sm text-red-600">{{ errors.priority }}</p>
    </div>

    <div>
      <label for="status" class="mb-1 block text-sm font-medium">Status</label>
      <select id="status" v-model="form.status" class="field">
        <option v-for="item in STATUSES" :key="item" :value="item">{{ item }}</option>
      </select>
    </div>

    <button type="submit" class="w-full rounded-lg bg-indigo-600 px-5 py-2 font-medium text-white hover:bg-indigo-700 sm:w-auto">
      Add Task
    </button>
  </form>
</template>