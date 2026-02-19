export default function TaskMenu({
  onAssign,
  onPriority,
  onStoryPoints,
  onDelete,
}: any) {
  return (
    <div className="absolute right-4 top-14 w-56 bg-white border border-slate-200 rounded-lg shadow-lg z-20">
      
      {/* Assign Task */}
      <button
        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-slate-100"
        onClick={() => {
          const name = prompt("Assign to");
          if (name) onAssign(name);
        }}
      >
        Assign Task
      </button>

      {/* Story Points (TEXT INPUT) */}
      <button
        className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-slate-100"
        onClick={() => {
          const points = prompt("Enter story points");
          if (points) onStoryPoints(Number(points));
        }}
      >
        Add Story Point
      </button>

      {/* Set Priority (BUTTONS) */}
      <div className="px-4 py-2">
        <p className="text-xs text-gray-500 mb-2">Set Priority</p>

        <div className="flex gap-2">
          <button
            className="flex-1 text-xs py-1 rounded-md bg-green-100 text-green-700 hover:bg-green-200"
            onClick={() => onPriority("Low")}
          >
            Low
          </button>

          <button
            className="flex-1 text-xs py-1 rounded-md bg-orange-100 text-orange-700 hover:bg-orange-200"
            onClick={() => onPriority("Medium")}
          >
            Medium
          </button>

          <button
            className="flex-1 text-xs py-1 rounded-md bg-red-100 text-red-700 hover:bg-red-200"
            onClick={() => onPriority("High")}
          >
            High
          </button>
        </div>
      </div>

      {/* Delete Task */}
      <button
        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-slate-100"
        onClick={onDelete}
      >
        Delete Task
      </button>
    </div>
  );
}
