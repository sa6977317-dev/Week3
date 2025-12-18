import { useEffect, useState } from "react";

export default function TaskManager() {
  const [modal, setModal] = useState(false);
  const [Tasks, setTasks] = useState(null);
  const [displayTasks, setDisplayedTasks] = useState(null);
  const [editModal, setEditModal] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Completed"];

  // === FETCH ALL TASKS
  const getAllTasks = async () => {
    try {
      const options = {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      };

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}getUserTasks`,
        options
      );

      if (response.ok) {
        const data = await response.json();
        // Save tasks in state
        setTasks(data.message);
        setDisplayedTasks(data.message);
      } else {
        console.error(
          "Failed to fetch tasks:",
          response.status,
          response.statusText
        );
      }
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  };

  // === USE EFFECT TO LOAD TASKS ON COMPONENT MOUNT
  useEffect(() => {
    getAllTasks();
  }, []);

  // ====== SUBMIT TASKS
  const handleUserTask = async (e) => {
    e.preventDefault();

    // Collect form data
    const formData = new FormData(e.target);
    const taskData = Object.fromEntries(formData.entries());

    try {
      // Prepare POST request
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      };

      // Send data to backend
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}createtask`,
        requestOptions
      );

      if (response.ok) {
        const result = await response.json();

        // Close the modal
        setModal(false);

        // Refresh task list
        getAllTasks();
      } else {
        console.error(
          "Failed to add task:",
          response.status,
          response.statusText
        );
      }
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // === TOGGLE TASK COMPLETION
  const completeTask = async (item) => {
    try {
      const options = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      };

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}completetask`,
        options
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Task updated:", data);
        getAllTasks(); // refresh task list
      } else {
        console.error(
          "Failed to update task:",
          response.status,
          response.statusText
        );
      }
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // === DELETE TASK
  const removeTask = async (task) => {
    try {
      const options = {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(task),
      };

      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}removetask  `,
        options
      );

      if (response.ok) {
        const data = await response.json();
        console.log("Task deleted:", data);
        getAllTasks(); // refresh task list
      } else {
        console.error(
          "Failed to delete task:",
          response.status,
          response.statusText
        );
      }
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  // ====== EDIT TASK
  const editTask = async (e) => {
    e.preventDefault();

    // Collect form data
    const formData = new FormData(e.target);
    const taskData = Object.fromEntries(formData.entries());

    const dataObj = {
      id: editModal._id,
      task: taskData.task,
      description: taskData.description,
      date: taskData.date,
    };

    try {
      // Prepare POST request
      const requestOptions = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataObj),
      };

      // Send data to backend
      const response = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}edittask`,
        requestOptions
      );

      if (response.ok) {
        const result = await response.json();

        setEditModal(null);

        // Refresh task list
        getAllTasks();
      } else {
        console.error(
          "Failed to add task:",
          response.status,
          response.statusText
        );
      }
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  const filteringTask = (filterType) => {
    setActiveFilter(filterType);
    if (filterType === "Completed") {
      setDisplayedTasks(Tasks?.filter((task) => task.completed === true) || []);
    } else {
      setDisplayedTasks(Tasks);
    }
  };

  return (
    <main className="min-h-screen bg-[#F5F7FF] relative">
      {/* === SHOW MODAL  */}
      {modal && (
        <div
          onClick={() => setModal(false)}
          className="bg-black/20 w-full min-h-screen absolute top-0 right-0 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[500px] min-h-[420px] bg-white rounded-3xl shadow-xl p-6 transform transition-all duration-300 animate-fadeScaleIn"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-gray-800">Add Task</h1>
              <button
                onClick={() => setModal(false)}
                className="text-gray-400 hover:text-red-500 text-xl font-semibold transition"
              >
                ✕
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleUserTask} className="flex flex-col gap-4">
              {/* TASK TITLE */}
              <label className="flex flex-col gap-2">
                <span className="text-gray-600 font-medium">Task Title</span>
                <input
                  required
                  type="text"
                  name="task"
                  className="border border-gray-300 rounded-lg px-3 py-2 outline-none text-gray-700 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  placeholder="Enter task title"
                />
              </label>

              {/* TASK DATE */}
              <label className="flex flex-col gap-2">
                <span className="text-gray-600 font-medium">Task Date</span>
                <input
                  required
                  type="date"
                  name="date"
                  className="border border-gray-300 rounded-lg px-3 py-2 outline-none text-gray-700 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                />
              </label>

              {/* TASK DESCRIPTION */}
              <label className="flex flex-col gap-2">
                <span className="text-gray-600 font-medium">
                  Task Description
                </span>
                <textarea
                  required
                  rows={4}
                  name="description"
                  className="border border-gray-300 rounded-lg px-3 py-2 outline-none text-gray-700 text-sm resize-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
                  placeholder="Enter task description"
                />
              </label>

              {/* BUTTON */}
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-5 py-2 rounded-lg hover:from-blue-600 hover:to-purple-600 transition"
              >
                Create Task
              </button>
            </form>
          </div>
        </div>
      )}
      {/* ========= EDIT MODAL  */}
      {editModal && (
        <div
          onClick={() => setEditModal(false)}
          className="bg-black/30 w-full min-h-screen fixed top-0 left-0 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-[520px] min-h-[450px] bg-gray-50 rounded-2xl shadow-2xl p-6 transform transition-all duration-300 hover:scale-105"
          >
            {/* HEADER */}
            <div className="flex items-center justify-between mb-6 border-b border-gray-200 pb-3">
              <h1 className="text-2xl font-semibold text-gray-900">
                Edit Task
              </h1>
              <button
                onClick={() => setEditModal(false)}
                className="text-gray-500 hover:text-red-500 text-xl font-bold transition"
              >
                ✕
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={editTask} className="flex flex-col gap-5">
              {/* TASK TITLE */}
              <label className="flex flex-col gap-2">
                <span className="text-gray-700 font-medium">Task Title</span>
                <input
                  required
                  type="text"
                  name="task"
                  defaultValue={editModal?.task}
                  className="border border-gray-300 rounded-md px-3 py-2 outline-none text-gray-800 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                  placeholder="Update task title"
                />
              </label>

              {/* TASK DATE */}
              <label className="flex flex-col gap-2">
                <span className="text-gray-700 font-medium">Task Date</span>
                <input
                  required
                  type="date"
                  name="date"
                  defaultValue={editModal?.date}
                  className="border border-gray-300 rounded-md px-3 py-2 outline-none text-gray-800 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                />
              </label>

              {/* TASK DESCRIPTION */}
              <label className="flex flex-col gap-2">
                <span className="text-gray-700 font-medium">
                  Task Description
                </span>
                <textarea
                  required
                  rows={4}
                  name="description"
                  defaultValue={editModal?.description}
                  className="border border-gray-300 rounded-md px-3 py-2 outline-none text-gray-800 text-sm resize-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition"
                  placeholder="Update task description"
                />
              </label>

              {/* BUTTON */}
              <button
                type="submit"
                className="bg-purple-500 text-white font-semibold px-5 py-2 rounded-lg hover:bg-purple-700 transition"
              >
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}
      {/* HEADER */}
      <header className="flex items-center justify-between px-6 py-4 bg-transparent">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-sm">
            TM
          </div>
          <h1 className="text-xl font-semibold text-gray-800 tracking-wide">
            Task Manager
          </h1>
        </div>
      </header>
      {/* SUB TEXT */}
      <p className="px-6 mt-2 text-sm text-gray-500">
        Create and manage your daily tasks.{" "}
        <span
          className="text-blue-500 underline cursor-pointer"
          onClick={() => setModal(true)}
        >
          Add One
        </span>
      </p>
      {/* FILTERS */}
      <section className="w-[97%] mx-auto flex gap-3 py-1 mt-[15px]">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => filteringTask(item)}
            className={`
            px-2 py-1.5 rounded-sm text-sm font-medium transition-all
            ${
              activeFilter === item
                ? "bg-blue-500 text-white shadow-lg"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }
          `}
          >
            {item}
          </button>
        ))}
      </section>
      {/* EMPTY STATE */}
      <style>
        {`
          @keyframes fadeScaleIn {
            0% { opacity: 0; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
          }
          .animate-fadeScaleIn {
            animation: fadeScaleIn 0.25s forwards;
          }
        `}
      </style>
      {/* ==== TASKS =  */}
      {displayTasks == null || displayTasks.length <= 0 ? (
        <section className="flex flex-col items-center justify-center mt-24 text-center">
          <div className="w-[280px] h-[220px] bg-white rounded-2xl shadow-md flex items-center justify-center">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center text-blue-500 text-2xl">
                📄
              </div>
              <p className="text-sm font-medium text-gray-600">
                No tasks available
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm text-gray-600">
            You don’t have any tasks yet.
            <span
              onClick={() => setModal(true)}
              className="ml-1 text-blue-500 font-medium cursor-pointer hover:underline"
            >
              Create your first task
            </span>
          </p>
        </section>
      ) : (
        <div className="w-[97%] mx-auto flex flex-wrap justify-center gap-[15px] mt-[20px]">
          {displayTasks.map((item) => (
            <div
              key={item._id}
              className="w-full bg-white rounded-3xl shadow-lg px-[15px] py-[10px] flex flex-col justify-between transform transition duration-300 hover:scale-101 hover:shadow-2xl cursor-pointer border-l-4 border-gradient-to-b from-blue-400 to-purple-500"
            >
              {/* Task Info */}
              <div onClick={() => setMoreInfo(item)}>
                <h3 className="text-lg font-semibold mb-1 text-black">
                  {item.task.charAt(0).toUpperCase() + item.task.slice(1)}
                </h3>

                <p
                  className="text-gray-600 text-sm mb-4"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.description}
                </p>

                <p className="text-xs text-gray-500">
                  Due Date:{" "}
                  <span className="font-medium text-gray-800">{item.date}</span>
                </p>
              </div>

              {/* Actions */}
              <div className="flex justify-between items-center mt-3">
                {/* Status Badge */}
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    item.completed
                      ? "bg-green-200 text-green-800"
                      : "bg-yellow-200 text-yellow-800"
                  }`}
                >
                  {item.completed ? "Completed" : "Pending"}
                </span>

                {/* Buttons */}
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditModal(item)}
                    className="px-3 py-1 rounded-lg text-sm font-medium bg-blue-500 text-white hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>

                  <button
                    className="px-3 py-1 rounded-lg text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600 transition"
                    onClick={() => completeTask(item)}
                  >
                    Complete
                  </button>
                  <button
                    className="px-3 py-1 rounded-lg text-sm font-medium bg-red-500 text-white hover:bg-red-600 transition"
                    onClick={() => removeTask(item)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}{" "}
    </main>
  );
}
