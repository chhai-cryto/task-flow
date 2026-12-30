<script setup>
const { tasks, summary } = useTasks()

const search = ref('')
const statusFilter = ref('')
const priorityFilter = ref('')

const filteredTasks = computed(() => {
    const keyword = search.value.trim().toLowerCase()

    return tasks.value.filter(task =>
        task.title.toLowerCase().includes(keyword)
        && (!statusFilter.value || task.status === statusFilter.value)
        && (!priorityFilter.value || task.priority === priorityFilter.value),
    )
})
</script>

<template>
    <section>
        <h1 class="text-2xl font-bold">Dashboard</h1>
        <p class="mt-1 text-slate-500">Here is an overview of your tasks.</p>

        <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard title="Total Tasks" :count="summary.total" />
            <SummaryCard title="Pending" :count="summary.pending" color="text-amber-600" />
            <SummaryCard title="In Progress" :count="summary.inProgress" color="text-blue-600" />
            <SummaryCard title="Completed" :count="summary.completed" color="text-green-600" />
        </div>

        <h2 class="mt-8 mb-4 text-xl font-bold">My Tasks</h2>
        <TaskFilters v-model:search="search" v-model:status="statusFilter" v-model:priority="priorityFilter"
            class="mb-4" />
        <TaskList :tasks="filteredTasks" />
    </section>
</template>