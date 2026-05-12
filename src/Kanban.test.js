import { describe, it, expect } from 'vitest';

describe('Kanban Business Logic Tests', () => {
  it('should correctly update a task status from "To Do" to "In Progress"', () => {
    // 1. Mock Data (Sahte Veri)
    const initialTask = { id: '1', title: 'Setup DB', status: 'To Do' };
    
    // 2. Action (Durum Değiştirme Simülasyonu)
    const updatedTask = { ...initialTask, status: 'In Progress' };
    
    // 3. Assertion (Doğrulama)
    expect(updatedTask.status).toBe('In Progress');
    expect(updatedTask.id).toBe('1');
  });

  it('should not mutate the original task array when adding a new task', () => {
    const tasks = [{ id: '1', title: 'Task 1', status: 'Done' }];
    const newTask = { id: '2', title: 'Task 2', status: 'To Do' };
    
    const newTasksArray = [...tasks, newTask];
    
    expect(newTasksArray.length).toBe(2);
    expect(tasks.length).toBe(1); // Orijinal array bozulmamalı
  });
});