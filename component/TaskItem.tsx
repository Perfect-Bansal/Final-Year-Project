"use client";
import { useState } from "react";
import TaskMenu from "./TaskMenu";

export default function TaskItem({
  task,
  onUpdate,
  onDelete,
}: {
  task: any;
  onUpdate: Function;
  onDelete: Function;
}) {
  const [open, setOpen] = useState(false);

  const priorityStyles: any = {
    High: "bg-red-500 text-white",
    Medium: "bg-orange-400 text-white",
    Low: "bg-green-500 text-white",
  };

  return (
    <div className="relative bg-white border border-slate-200 rounded-lg px-5 py-4 flex justify-between items-center">
      <div>
        <p className="font-medium text-slate-800">{task.title}</p>
        <p className="text-xs text-gray-800 mt-1">
          ⏱ {task.date} • {task.assignee}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm font-medium text-slate-700">
          {task.storyPoints}
        </span>

        <span
          className={`px-3 py-1 text-xs rounded-full ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>

        <button onClick={() => setOpen(!open)} className="text-xl text-black">
          ⋯
        </button>

        {open && (
          <TaskMenu
            onAssign={(assignee: string) =>
              onUpdate(task.id, { assignee })
            }
            onPriority={(priority: string) =>
              onUpdate(task.id, { priority })
            }
            onStoryPoints={(storyPoints: number) =>
              onUpdate(task.id, { storyPoints })
            }
            onDelete={() => onDelete(task.id)}
          />
        )}
      </div>
    </div>
  );
}
