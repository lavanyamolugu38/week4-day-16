"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

export default function ProjectsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const projects = [
    {
      id: 1,
      name: "WorkHub Timesheet",
      team: "Development",
      status: "Active",
      progress: 75,
    },
    {
      id: 2,
      name: "Employee Portal",
      team: "HR",
      status: "Completed",
      progress: 100,
    },
    {
      id: 3,
      name: "Payroll System",
      team: "Finance",
      status: "Pending",
      progress: 40,
    },
    {
      id: 4,
      name: "CRM Dashboard",
      team: "Sales",
      status: "Active",
      progress: 65,
    },
  ];

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}
      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Projects
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all company projects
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
            placeholder="Search Projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border w-full rounded-lg py-2 pl-10 pr-4"
          />

        </div>

        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg">

          <Plus size={18} />

          Add Project

        </button>

      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow mt-8 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">Project</th>

              <th className="p-4 text-left">Team</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-left">Progress</th>

              <th className="p-4 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredProjects.map((project) => (

              <tr
                key={project.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4 font-medium">
                  {project.name}
                </td>

                <td className="p-4">
                  {project.team}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${
                      project.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : project.status === "Completed"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {project.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="w-full bg-gray-200 rounded-full h-3">

                    <div
                      className="bg-indigo-600 h-3 rounded-full"
                      style={{
                        width: `${project.progress}%`,
                      }}
                    />

                  </div>

                  <p className="text-sm mt-2">
                    {project.progress}%
                  </p>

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