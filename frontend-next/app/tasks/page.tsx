"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

export default function TasksPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const tasks = [
    {
      id: 1,
      task: "Build Login Page",
      project: "WorkHub",
      assignedTo: "Lavanya",
      priority: "High",
      status: "Completed",
    },
    {
      id: 2,
      task: "Dashboard UI",
      project: "WorkHub",
      assignedTo: "Rahul",
      priority: "Medium",
      status: "In Progress",
    },
    {
      id: 3,
      task: "API Integration",
      project: "Employee Portal",
      assignedTo: "Priya",
      priority: "High",
      status: "Pending",
    },
    {
      id: 4,
      task: "Timesheet Module",
      project: "Payroll",
      assignedTo: "Kiran",
      priority: "Low",
      status: "Completed",
    },
  ];

  const filteredTasks = tasks.filter((item) =>
    item.task.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Tasks
          </h1>

          <p className="text-gray-500 mt-2">
            Manage project tasks
          </p>
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
        >
          ← Dashboard
        </button>

      </div>

      {/* Search + Add */}
      <div className="bg-white rounded-xl shadow p-5 mt-8 flex justify-between items-center">

        <div className="relative w-96">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search Tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border w-full rounded-lg py-2 pl-10 pr-4"
          />

        </div>

        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg">

          <Plus size={18} />

          Add Task

        </button>

      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow mt-8 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">Task</th>
              <th className="p-4 text-left">Project</th>
              <th className="p-4 text-left">Assigned To</th>
              <th className="p-4 text-left">Priority</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredTasks.map((task) => (

              <tr
                key={task.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4 font-medium">
                  {task.task}
                </td>

                <td className="p-4">
                  {task.project}
                </td>

                <td className="p-4">
                  {task.assignedTo}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority}
                  </span>

                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${
                      task.status === "Completed"
                        ? "bg-green-100 text-green-700"
                        : task.status === "In Progress"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {task.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg">
                      <Pencil size={18} />
                    </button>

                    <button className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg">
                      <Trash2 size={18} />
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}