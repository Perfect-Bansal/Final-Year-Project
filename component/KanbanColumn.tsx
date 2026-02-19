"use client";

import { Draggable } from "@hello-pangea/dnd";
import { Pencil, Trash2 } from "lucide-react";

export default function KanbanColumn({
  column,
  onRename,
  onDelete,
  onAddTask, // ✅ receive the function from parent
}: any) {

  return (
    <div className="bg-[#eaf6fb] rounded-xl p-4 min-h-[320px] flex-1">
      {/* COLUMN HEADER */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium text-slate-700">{column.title}</h3>
        <div className="flex gap-2">
          <button onClick={() => onRename(column.id)}>
            <Pencil size={14} />
          </button>
          <button onClick={() => onDelete(column.id)}>
            <Trash2 size={14} className="text-red-500" />
          </button>
        </div>
      </div>

      {/* TASKS */}
      <div className="space-y-3">
        {column.tasks.map((task: any, index: number) => (
          <Draggable draggableId={task.id} index={index} key={task.id}>
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.draggableProps}
                {...provided.dragHandleProps}
                className="bg-white p-3 rounded-lg border border-slate-200 hover:shadow-sm transition-shadow"
              >
                <p className="text-sm font-medium text-slate-800">
                  {task.title}
                </p>
                {task.description ? (
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                    {task.description}
                  </p>
                ) : null}
                <p className="text-xs text-slate-500 mt-1">
                  ⏱ {task.date ?? task.dueDate ?? "—"} • {task.assignee ?? "Unassigned"}
                </p>
              </div>
            )}
          </Draggable>
        ))}
      </div>

      {/* ADD TASK BUTTON */}
      <button
        onClick={() => onAddTask(column.id)} // ✅ call parent function
        className="mt-4 w-full bg-black text-white rounded-full py-1 text-sm"
      >
        + Add Task
      </button>
    </div>
  );
}
