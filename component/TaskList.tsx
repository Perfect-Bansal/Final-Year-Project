"use client";

import { useState, useEffect } from "react";
import TaskItem from "./TaskItem";
import { Droppable, Draggable } from "@hello-pangea/dnd";

type Task = {
  id: string | number;
  title: string;
  date?: string;
  assignee?: string;
  priority?: string;
  storyPoints?: number;
};

export default function TaskList({
  tasks: initialTasks,
  onTasksChange,
  onOpenCreateTask,
}: {
  tasks: Task[];
  onTasksChange?: (tasks: Task[]) => void;
  onOpenCreateTask?: () => void;
}) {
  const isControlled = typeof onTasksChange === "function";
  const [internalTasks, setInternalTasks] = useState<Task[]>(initialTasks);

  const tasks = isControlled ? initialTasks : internalTasks;
  const setTasks = isControlled
    ? (updater: Task[] | ((prev: Task[]) => Task[])) => {
        const next = typeof updater === "function" ? updater(initialTasks) : updater;
        onTasksChange?.(next);
      }
    : setInternalTasks;

  useEffect(() => {
    if (!isControlled) setInternalTasks(initialTasks);
  }, [initialTasks, isControlled]);

  const totalStoryPoints = tasks.reduce(
    (sum, task) => sum + (task.storyPoints || 0),
    0,
  );

  const addTask = () => {
    if (onOpenCreateTask) {
      onOpenCreateTask();
      return;
    }
    const title = prompt("Task title");
    if (!title) return;

    const newTask: Task = {
      id: `task-${Date.now()}`,
      title,
      date: "Today",
      priority: "Low",
      storyPoints: 0,
      assignee: "Unassigned",
    };
    const next = [...tasks, newTask];
    if (isControlled) onTasksChange?.(next);
    else setInternalTasks(next);
  };

  const updateTask = (id: string | number, updates: Partial<Task>) => {
    const next = tasks.map((t) => (t.id === id ? { ...t, ...updates } : t));
    if (isControlled) onTasksChange?.(next);
    else setInternalTasks(next);
  };

  const deleteTask = (id: string | number) => {
    const confirmDelete = window.confirm("Delete this task?");
    if (!confirmDelete) return;

    const next = tasks.filter((t) => t.id !== id);
    if (isControlled) onTasksChange?.(next);
    else setInternalTasks(next);
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-semibold text-slate-800">
          Task Management
        </h1>
        <div className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm">
          Total Story Points: <b>{totalStoryPoints}</b>
        </div>
      </div>

      <div className="space-y-4">
        <Droppable droppableId="TASK_LIST">
          {(provided) => (
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="space-y-4"
            >
              {tasks.map((task, index) => (
                <Draggable
                  draggableId={String(task.id)}
                  index={index}
                  key={task.id}
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                    >
                      <TaskItem
                        task={task}
                        onUpdate={updateTask}
                        onDelete={deleteTask}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
        <button
          onClick={addTask}
          className="w-full border border-dashed border-slate-300 rounded-lg py-3 text-sm text-slate-600 hover:bg-slate-50 mt-4"
        >
          + Add Task
        </button>
      </div>
    </section>
  );
}
