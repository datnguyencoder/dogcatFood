import React, { createContext, useState } from 'react';

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Task 1', description: 'Task 1 description', dueDate: '2024-12-31', priority: 'high', status: 'To Do' },
    { id: 2, title: 'Task 2', description: 'Task 2 description', dueDate: '2024-12-31', priority: 'medium', status: 'In Progress' },
    { id: 3, title: 'Task 3', description: 'Task 3 description', dueDate: '2024-12-31', priority: 'low', status: 'Done' },
  ]);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: tasks.length + 1 }]);
  };

  const updateTask = (updatedTask) => {
    setTasks(tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateTask, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};
