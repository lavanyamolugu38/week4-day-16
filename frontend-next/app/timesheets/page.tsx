"use client";

import { useRouter } from "next/navigation";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

export default function TimesheetsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const timesheets = [
    {
      id: 1,
      employee: "Lavanya",
      project: "WorkHub",
      task: "Dashboard UI",
      date: "07-08-2026",
      hours: 8,
      status: "Approved",
    },
    {
      id: 2,
      employee: "Rahul",
      project: "Employee Portal",
      task: "Login API",
      date: "06-08-2026",
      hours: 7,
      status: "Pending",
    },
    {
      id: 3,
      employee: "Priya",
      project: "Payroll",
      task: "Database",
      date: "05-08-2026",
      hours: 6,
      status: "Approved",
    },
    {
      id: 4,
      employee: "Kiran",
      project: "WorkHub",
      task: "Testing",
      date: "04-08-2026",
      hours: 5,
      status: "Rejected",
    },
  ];

  const filtered = timesheets.filter((item) =>
    item.employee.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-8">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Timesheets
          </h1>

          <p className="text-gray-500 mt-2">
            Manage employee working hours
          </p>
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
        >
          ← Dashboard
        </button>

      </div>

      <div className="grid grid-cols-4 gap-6 mt-8">

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Total Entries</p>
          <h2 className="text-4xl font-bold text-indigo-600 mt-2">24</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Hours Logged</p>
          <h2 className="text-4xl font-bold text-indigo-600 mt-2">168</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Approved</p>
          <h2 className="text-4xl font-bold text-indigo-600 mt-2">20</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">Pending</p>
          <h2 className="text-4xl font-bold text-indigo-600 mt-2">4</h2>
        </div>

      </div>

      <div className="bg-white rounded-xl shadow p-5 mt-8 flex justify-between items-center">

        <div className="relative w-96">

          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search Employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg py-2 pl-10 pr-4 w-full"
          />

        </div>

        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg">

          <Plus size={18} />

          Add Timesheet

        </button>

      </div>

      <div className="bg-white rounded-xl shadow mt-8 overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Project</th>
              <th className="p-4 text-left">Task</th>
              <th className="p-4 text-left">Date</th>
              <th className="p-4 text-left">Hours</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filtered.map((item) => (

              <tr key={item.id} className="border-b hover:bg-slate-50">

                <td className="p-4">{item.employee}</td>
                <td className="p-4">{item.project}</td>
                <td className="p-4">{item.task}</td>
                <td className="p-4">{item.date}</td>
                <td className="p-4">{item.hours}</td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      item.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-3">

                    <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700">
                      <Pencil size={18} />
                    </button>

                    <button className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700">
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