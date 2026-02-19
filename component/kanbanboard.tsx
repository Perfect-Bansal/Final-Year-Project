"use client";

import { Droppable } from "@hello-pangea/dnd";
import KanbanColumn from "./KanbanColumn";

type Column = {
  id: string;
  title: string;
  tasks: { id: string; title: string; date?: string; dueDate?: string; assignee?: string; description?: string; priority?: string; storyPoints?: number }[];
};

type KanbanBoardProps = {
  columns: Column[];
  setColumns: (updater: Column[] | ((prev: Column[]) => Column[])) => void;
  onOpenCreateTask?: (columnId: string) => void;
};

export default function KanbanBoard({
  columns,
  setColumns,
  onOpenCreateTask,
}: KanbanBoardProps) {
  const addColumn = () => {
    const name = prompt("Column name");
    if (!name) return;

    setColumns([
      ...columns,
      {
        id: Date.now().toString(),
        title: name,
        tasks: [],
      },
    ]);
  };

  const renameColumn = (id: string) => {
    const name = prompt("New column name");
    if (!name) return;

    setColumns(
      columns.map((col) =>
        col.id === id ? { ...col, title: name } : col,
      ),
    );
  };

  const deleteColumn = (id: string) => {
    const column = columns.find((c) => c.id === id);
    if (!column) return;

    if (column.tasks.length > 0) {
      alert("Please move all tasks before deleting this column.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${column.title}" column?`,
    );

    if (!confirmDelete) return;

    setColumns(columns.filter((c) => c.id !== id));
  };

  const handleAddTask = (columnId: string) => {
    if (onOpenCreateTask) {
      onOpenCreateTask(columnId);
    } else {
      const title = prompt("Task title");
      if (!title) return;
      setColumns((prev) =>
        prev.map((col) =>
          col.id === columnId
            ? {
                ...col,
                tasks: [
                  ...col.tasks,
                  {
                    id: Date.now().toString(),
                    title,
                    date: "Today",
                    assignee: "You",
                  },
                ],
              }
            : col,
        ),
      );
    }
  };

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Kanban Board</h2>
        <button
          onClick={addColumn}
          className="px-4 py-2 bg-slate-800 text-white rounded-lg text-sm hover:bg-slate-700"
        >
          + Add Column
        </button>
      </div>

      <div className="flex gap-6 overflow-x-auto">
        {columns.map((column) => (
          <Droppable droppableId={column.id} key={column.id}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="min-w-[280px]"
              >
                <KanbanColumn
                  column={column}
                  onRename={renameColumn}
                  onDelete={deleteColumn}
                  onAddTask={handleAddTask}
                />

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </div>
  );
}
