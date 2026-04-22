import { create } from 'zustand';

const useStore = create((set) => ({
  // Our global state holding the Kanban tasks
  tasks: [
    { id: 1, title: 'Set up Vite + React', status: 'Done' },
    { id: 2, title: 'Implement Auth Routing', status: 'Done' },
    { id: 3, title: 'Setup Zustand State', status: 'In Progress' },
    { id: 4, title: 'Connect to Database', status: 'To Do' },
  ],
  
  // Function to add a new task
  addTask: (newTask) => set((state) => ({ 
    tasks: [...state.tasks, newTask] 
  })),
  
  // Function to move a task to a different column
  moveTask: (taskId, newStatus) => set((state) => ({
    tasks: state.tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    )
  }))
}));

export default useStore;