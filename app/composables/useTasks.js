import { sampleTasks } from '~/data/sampleTasks'

export function useTasks() {
  const tasks = useState('tasks', () => sampleTasks.map(task => ({ ...task })))

  const countByStatus = status => tasks.value.filter(task => task.status === status).length

  const summary = computed(() => ({
    total: tasks.value.length,
    pending: countByStatus('Pending'),
    inProgress: countByStatus('In Progress'),
    completed: countByStatus('Completed'),
  }))

    function updateStatus(id, status) {
    const task = tasks.value.find(item => item.id === id)
    if (task) task.status = status
  }

    function addTask(newTask) {
    tasks.value.unshift({ id: Date.now(), ...newTask })
  }

  return { tasks, summary, updateStatus, addTask }
}