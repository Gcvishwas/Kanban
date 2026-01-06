import { useEffect, useState } from "react";

const App = () => {
  const defaultColumns = {
    todo: {
      name: "To Do",
      items: [
        { id: "1", content: "Build component for sales" },
        { id: "2", content: "Test component" },
      ],
    },
    inProgress: {
      name: "In Progress",
      items: [{ id: "3", content: "Building Dashboard" }],
    },
    done: {
      name: "Done",
      items: [{ id: "4", content: "Built Home Component" }],
    },
  };

  const [columns, setColumns] = useState(() => {
    const savedColumns = localStorage.getItem("kanban-columns");
    console.log("savedColumns:", savedColumns);
    return savedColumns ? JSON.parse(savedColumns) : defaultColumns;
  });
  const [newTask, setNewTask] = useState("");
  const [activeColumns, setActiveColumns] = useState("todo");
  const [draggedItems, setDraggedItems] = useState(null);

  console.log("columns:", columns);
  console.log("newTask: " + newTask);
  console.log("activeColumns:" + activeColumns);
  console.log("draggedItems:" + draggedItems);

  useEffect(() => {
    localStorage.setItem("kanban-columns", JSON.stringify(columns));
  }, [columns]);

  const addNewTask = () => {
    if (newTask.trim() === "") return;
    const updatedColumns = {
      ...columns,
    };
    updatedColumns[activeColumns].items.push({
      id: Date.now().toString(),
      content: newTask,
    });

    setColumns(updatedColumns);
    setNewTask("");
  };

  const removeTask = (columnId, taskId) => {
    const updatedColumns = { ...columns };
    updatedColumns[columnId].items = updatedColumns[columnId].items.filter(
      (item) => item.id != taskId
    );
    setColumns(updatedColumns);
  };

  // Drag start
  const handleDragStart = (columnId, item) => {
    setDraggedItems({ columnId, item });
  };
  // Allow drop
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  //Drop Task

  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (!draggedItems) return;
    const { columnId: sourceColumnId, item } = draggedItems;

    if (sourceColumnId == columnId) return;

    const updatedColumns = { ...columns };
    updatedColumns[sourceColumnId].items = updatedColumns[
      sourceColumnId
    ].items.filter((i) => i.id != item.id);
    updatedColumns[columnId].items.push(item);
    setColumns(updatedColumns);
    setDraggedItems(null);
  };

  const columnStyles = {
    todo: {
      header: "bg-linear-to-r from-blue-600 to-blue-400",
    },
    inProgress: {
      header: "bg-linear-to-r from-yellow-600 to-yellow-400",
    },
    done: {
      header: "bg-linear-to-r from-green-600 to-green-400",
    },
  };
  return (
    <>
      <div className="p-6 flex items-center justify-center min-h-screen w-full bg-linear-to-r from-zinc-700 to-zinc-800">
        <div className="flex flex-col items-center justify-center gap-4 w-full max-w-6xl">
          <h1 className="text-6xl font-bold mb-8 text-transparent bg-linear-to-r from-green-400 via-green-600 to-green-800 bg-clip-text">
            Kanban Board
          </h1>
          {/* Task Input */}
          <div className="mb-8 flex w-full max-w-lg rounded-lg overflow-hidden">
            <input
              type="text"
              placeholder="Enter task..."
              value={newTask}
              className="grow border-none p-3 bg-zinc-700 text-white"
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addNewTask()}
            />
            <select
              value={activeColumns}
              onChange={(e) => setActiveColumns(e.target.value)}
              className="p-3 bg-zinc-700 text-white border-0 border-zinc-700"
            >
              {Object.keys(columns).map((columnId) => (
                <option value={columnId} key={columnId}>
                  {columns[columnId].name}
                </option>
              ))}
            </select>
            <button
              onClick={addNewTask}
              className="px-6 bg-green-400 text-white font-medium hover:bg-green-700 transition-all duration-200 cursor-pointer"
            >
              Add
            </button>
          </div>
          {/* Columns */}
          <div className="flex items-center justify-center gap-6 overflow-x-auto  pb-6 w-full">
            {Object.keys(columns).map((columnId) => (
              <div
                key={columnId}
                className="shrink-0 w-80 bg-zinc-800 rounded-lg shadow-xl border-t-4"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, columnId)}
              >
                <div
                  className={`p-4 text-white font-bold text-xl rounded-t-md ${columnStyles[columnId].header}`}
                >
                  {columns[columnId].name}
                  <span className="ml-2 px-2 py-1 bg-zinc-800 bg-opacity-70 rounded-lg text-small">
                    {columns[columnId].items.length}
                  </span>
                </div>
                {/* Tasks */}
                <div className="p-3 min-h-64">
                  {columns[columnId].items.length === 0 ? (
                    <div className="text-center py-10 text-zinc-500 italic text-sm">
                      Drop Tasks Here
                    </div>
                  ) : (
                    columns[columnId].items.map((item) => (
                      <div
                        key={item.id}
                        className="p-4 mb-3 bg-zinc-700 text-white rounded-lg shadow-md cursor-move flex items-center justify-between transform transition-all hover:scale-105 hover:shadow-lg"
                        draggable
                        onDragStart={() => handleDragStart(columnId, item)}
                      >
                        <span className="mr-2">{item.content}</span>
                        <button
                          onClick={() => removeTask(columnId, item.id)}
                          className="text-zinc-400 hover:text-red-400 transition-colors duration-200 w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-600"
                        >
                          <span className="text-lg cursor-pointer">X</span>
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default App;
