"use client";

import { useState, useEffect, useCallback } from "react";
import { DragDropContext } from "@hello-pangea/dnd";
import { useSearchParams } from "next/navigation";
import Sidebar from "@/component/sidebar";
import TopNavbar from "@/component/navbar";
import BreadcrumbNav from "@/component/BreadcrumbNav";
import TaskList from "@/component/TaskList";
import KanbanBoard from "@/component/kanbanboard";
import { getProjects, type Project } from "@/app/services/projectApi";
import {
  getBoardByProject,
  updateBoard,
  type Board as BoardType,
  type BoardColumn,
} from "@/app/services/boardApi";
import CreateTaskModal, { type CreateTaskForm } from "@/component/CreateTaskModal";

type TaskState = {
  id: string;
  title: string;
  description?: string;
  date: string;
  assignee: string;
  priority?: string;
  storyPoints?: number;
};

type ColumnState = {
  id: string;
  title: string;
  tasks: TaskState[];
};

function normalizeColumn(col: BoardColumn): ColumnState {
  return {
    id: col._id || col.id || "",
    title: col.title,
    tasks: (col.tasks || []).map((t) => ({
      id: t._id || t.id || "",
      title: t.title,
      description: t.description,
      date: t.dueDate || t.date || "Today",
      assignee: t.assignee || "Unassigned",
      priority: t.priority,
      storyPoints: t.storyPoints,
    })),
  };
}

function normalizeBoard(board: BoardType): ColumnState[] {
  return (board.columns || []).map(normalizeColumn);
}

function columnsToPayload(columns: ColumnState[]): BoardColumn[] {
  return columns.map((col, colIndex) => ({
    _id: col.id,
    id: col.id,
    title: col.title,
    order: colIndex,
    tasks: col.tasks.map((t, taskIndex) => ({
      _id: t.id,
      id: t.id,
      title: t.title,
      description: t.description ?? "",
      dueDate: t.date,
      assignee: t.assignee,
      priority: (t.priority as "High" | "Medium" | "Low") || "Low",
      storyPoints: t.storyPoints ?? 0,
      order: taskIndex,
    })),
  }));
}

export default function BoardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [boardId, setBoardId] = useState<string | null>(null);
  const [columns, setColumns] = useState<ColumnState[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createTaskModalOpen, setCreateTaskModalOpen] = useState(false);
  const [createTaskColumnId, setCreateTaskColumnId] = useState<string | null>(null);

  const loadProjects = useCallback(async () => {
    try {
      const res = await getProjects();
      if (res.success && res.data?.projects) {
        setProjects(res.data.projects);
        if (!selectedProjectId && res.data.projects.length > 0) {
          setSelectedProjectId(res.data.projects[0]._id);
        }
      }
    } catch {
      setError("Failed to load projects.");
    } finally {
      setLoading(false);
    }
  }, [selectedProjectId]);

  useEffect(() => {
    loadProjects();
  }, []);

  const searchParams = useSearchParams();
  useEffect(() => {
    const projectIdFromUrl = searchParams.get("projectId");
    if (projectIdFromUrl && projects.some((p) => p._id === projectIdFromUrl)) {
      setSelectedProjectId(projectIdFromUrl);
    }
  }, [searchParams, projects]);

  useEffect(() => {
    if (!selectedProjectId) {
      setBoardId(null);
      setColumns([]);
      return;
    }
    let mounted = true;
    setLoading(true);
    setError(null);
    getBoardByProject(selectedProjectId)
      .then((res) => {
        if (!mounted) return;
        if (res.success && res.data?.board) {
          setBoardId(res.data.board._id);
          setColumns(normalizeBoard(res.data.board));
        } else {
          setColumns([]);
          setBoardId(null);
        }
      })
      .catch(() => {
        if (mounted) setError("Failed to load board.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [selectedProjectId]);

  const persistBoard = useCallback(
    async (nextColumns: ColumnState[]) => {
      if (!boardId) return;
      setSaving(true);
      try {
        await updateBoard(boardId, { columns: columnsToPayload(nextColumns) });
        setColumns(nextColumns);
      } catch {
        setError("Failed to save board.");
      } finally {
        setSaving(false);
      }
    },
    [boardId]
  );

  const setColumnsAndPersist = useCallback(
    (updater: (prev: ColumnState[]) => ColumnState[]) => {
      setColumns((prev) => {
        const next = updater(prev);
        if (boardId) {
          setSaving(true);
          updateBoard(boardId, { columns: columnsToPayload(next) })
            .then(() => setError(null))
            .catch(() => setError("Failed to save board."))
            .finally(() => setSaving(false));
        }
        return next;
      });
    },
    [boardId]
  );

  const handleDragEnd = useCallback(
    (result: { source: { droppableId: string; index: number }; destination: { droppableId: string; index: number } | null; draggableId: string }) => {
      const { source, destination, draggableId } = result;
      if (!destination) return;

      if (source.droppableId === "TASK_LIST") {
        const firstCol = columns[0];
        const task = firstCol?.tasks[source.index] ?? {
          id: `task-${Date.now()}`,
          title: "New task",
          date: "Today",
          assignee: "You",
        };
        setColumnsAndPersist((prev) => {
          const next = [...prev];
          if (next.length === 0) {
            next.push({
              id: `col-${Date.now()}`,
              title: "To Do",
              tasks: [{ ...task, id: task.id ? String(task.id) : `task-${Date.now()}` }],
            });
            return next;
          }
          const destCol = next.find((c) => c.id === destination.droppableId);
          if (!destCol) return prev;
          const taskToMove = { ...task, id: String(task.id) };
          next[0] = {
            ...next[0],
            tasks: next[0].tasks.filter((_, i) => i !== source.index),
          };
          const destIndex = next.findIndex((c) => c.id === destination.droppableId);
          next[destIndex] = {
            ...next[destIndex],
            tasks: (() => {
              const t = [...next[destIndex].tasks];
              t.splice(destination.index, 0, taskToMove);
              return t;
            })(),
          };
          return next;
        });
        return;
      }

      setColumnsAndPersist((prev) => {
        const sourceCol = prev.find((c) => c.id === source.droppableId);
        const destCol = prev.find((c) => c.id === destination.droppableId);
        if (!sourceCol || !destCol) return prev;

        const movedTask = sourceCol.tasks[source.index];
        if (!movedTask) return prev;

        return prev.map((col) => {
          if (col.id === sourceCol.id) {
            return {
              ...col,
              tasks: col.tasks.filter((_, i) => i !== source.index),
            };
          }
          if (col.id === destCol.id) {
            const newTasks = [...col.tasks];
            newTasks.splice(destination.index, 0, movedTask);
            return { ...col, tasks: newTasks };
          }
          return col;
        });
      });
    },
    [columns, setColumnsAndPersist]
  );

  const taskListTasks = columns[0]?.tasks ?? [];

  const handleCreateTask = useCallback(
    (form: CreateTaskForm) => {
      const task: TaskState = {
        id: `task-${Date.now()}`,
        title: form.title,
        description: form.description,
        date: form.date || "No date",
        assignee: form.assignee || "Unassigned",
        priority: form.priority,
        storyPoints: form.storyPoints ?? 0,
      };
      const targetColumnId = createTaskColumnId;
      setColumnsAndPersist((prev) => {
        const next = [...prev];
        if (targetColumnId) {
          const colIndex = next.findIndex((c) => c.id === targetColumnId);
          if (colIndex >= 0) {
            next[colIndex] = {
              ...next[colIndex],
              tasks: [...next[colIndex].tasks, task],
            };
            return next;
          }
        }
        if (next.length === 0) {
          next.push({
            id: `col-${Date.now()}`,
            title: "To Do",
            tasks: [task],
          });
          return next;
        }
        next[0] = { ...next[0], tasks: [...next[0].tasks, task] };
        return next;
      });
      setCreateTaskModalOpen(false);
      setCreateTaskColumnId(null);
    },
    [createTaskColumnId, setColumnsAndPersist]
  );

  const openCreateTaskModal = useCallback((columnId: string | null) => {
    setCreateTaskColumnId(columnId);
    setCreateTaskModalOpen(true);
  }, []);

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopNavbar />

        <CreateTaskModal
          open={createTaskModalOpen}
          onClose={() => {
            setCreateTaskModalOpen(false);
            setCreateTaskColumnId(null);
          }}
          onSubmit={handleCreateTask}
          columnTitle={
            createTaskColumnId
              ? columns.find((c) => c.id === createTaskColumnId)?.title
              : columns[0]?.title
          }
        />

        <main className="p-6 md:p-8 space-y-8">
          {/* Breadcrumb + Project selector */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 opacity-0 animate-slide-up" style={{ animationFillMode: "forwards" }}>
            <BreadcrumbNav
              items={[
                { label: "Dashboard", href: "/Dashboard" },
                {
                  label: selectedProjectId
                    ? (projects.find((p) => p._id === selectedProjectId)?.name ?? "Board")
                    : "Board",
                },
              ]}
            />
            <div className="flex flex-wrap items-center gap-3">
              <label className="text-sm font-medium text-slate-600">Project:</label>
              <select
                value={selectedProjectId ?? ""}
                onChange={(e) => setSelectedProjectId(e.target.value || null)}
                className="border border-slate-200 rounded-xl px-4 py-2.5 text-slate-800 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              >
                <option value="">Select project</option>
                {projects.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name}
                  </option>
                ))}
              </select>
              {saving && (
                <span className="text-sm text-slate-500 flex items-center gap-1">
                  <span className="inline-block w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                  Saving…
                </span>
              )}
              {error && (
                <span className="text-sm text-red-600 font-medium">{error}</span>
              )}
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-16 gap-4 opacity-0 animate-fade-in" style={{ animationFillMode: "forwards" }}>
              <div className="w-10 h-10 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <p className="text-slate-600">Loading board…</p>
            </div>
          ) : !selectedProjectId ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center opacity-0 animate-scale-in" style={{ animationFillMode: "forwards" }}>
              <p className="text-slate-600 mb-4">Select a project to view its board.</p>
              <p className="text-sm text-slate-500">Choose a project from the dropdown above.</p>
            </div>
          ) : (
            <div className="space-y-8 opacity-0 animate-slide-up stagger-2" style={{ animationDelay: "0.08s", animationFillMode: "forwards" }}>
            <DragDropContext onDragEnd={handleDragEnd}>
              <TaskList
                tasks={taskListTasks}
                onTasksChange={(tasks) => {
                  setColumnsAndPersist((prev) => {
                    const next = [...prev];
                    if (next.length === 0) {
                      next.push({
                        id: `col-${Date.now()}`,
                        title: "To Do",
                        tasks: tasks.map((t) => ({
                          id: typeof t.id === "string" ? t.id : String(t.id),
                          title: t.title,
                          description: (t as TaskState).description,
                          date: t.date ?? "Today",
                          assignee: t.assignee ?? "Unassigned",
                          priority: t.priority,
                          storyPoints: t.storyPoints,
                        })),
                      });
                      return next;
                    }
                    next[0] = { ...next[0], tasks: tasks as TaskState[] };
                    return next;
                  });
                }}
                onOpenCreateTask={() => openCreateTaskModal(null)}
              />
              <KanbanBoard
                columns={columns}
                setColumns={(updaterOrValue: ColumnState[] | ((prev: ColumnState[]) => ColumnState[])) => {
                  if (typeof updaterOrValue === "function") {
                    setColumnsAndPersist(updaterOrValue as (prev: ColumnState[]) => ColumnState[]);
                  } else {
                    setColumnsAndPersist(() => updaterOrValue);
                  }
                }}
                onOpenCreateTask={openCreateTaskModal}
              />
            </DragDropContext>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
