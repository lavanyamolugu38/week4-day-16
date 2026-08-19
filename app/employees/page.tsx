"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";

type Department = {
  id: number;
  name: string;
};

type Employee = {
  id: number;
  employee_id: string;
  name: string;
  department_id: number;
  role: string;
  created_at?: string;
};

const API_URL = "http://127.0.0.1:3001";

export default function EmployeesPage() {
  const [showForm, setShowForm] = useState(false);

  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [departmentId, setDepartmentId] = useState("");
  const [role, setRole] = useState("");

  const [employees, setEmployees] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    try {
      setLoading(true);

      const [employeesResponse, departmentsResponse] = await Promise.all([
        fetch(`${API_URL}/employees`),
        fetch(`${API_URL}/departments`),
      ]);

      if (!employeesResponse.ok) {
        throw new Error("Failed to load employees");
      }

      if (!departmentsResponse.ok) {
        throw new Error("Failed to load departments");
      }

      const employeeData = await employeesResponse.json();
      const departmentData = await departmentsResponse.json();

      setEmployees(employeeData);
      setDepartments(departmentData);
    } catch (error) {
      console.error("Failed to load employee data:", error);
      alert("Unable to load employee data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddEmployee = async () => {
    if (!employeeId.trim()) {
      alert("Please enter employee ID");
      return;
    }

    if (!name.trim()) {
      alert("Please enter employee name");
      return;
    }

    if (!departmentId) {
      alert("Please select department");
      return;
    }

    if (!role.trim()) {
      alert("Please enter employee role");
      return;
    }

    try {
      setSaving(true);

      const response = await fetch(`${API_URL}/employees`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          employee_id: employeeId.trim(),
          name: name.trim(),
          department_id: Number(departmentId),
          role: role.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Failed to add employee");
        return;
      }

      setEmployees((currentEmployees) => [
        ...currentEmployees,
        data,
      ]);

      setEmployeeId("");
      setName("");
      setDepartmentId("");
      setRole("");
      setShowForm(false);

      alert("Employee added successfully");
    } catch (error) {
      console.error("Add employee error:", error);
      alert("Backend connection failed");
    } finally {
      setSaving(false);
    }
  };

  const getDepartmentName = (departmentId: number) => {
    const department = departments.find(
      (item) => item.id === departmentId
    );

    return department?.name || "Unknown";
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 min-h-screen flex-1">
        <header className="border-b border-gray-200 bg-white px-8 py-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Employees
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage employees and their organizational details
          </p>
        </header>

        <section className="p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Employee Directory
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                View and add employees to WorkHub.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              Add Employee
            </button>
          </div>

          {showForm && (
            <div className="mb-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Add Employee
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Enter the employee details below.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Employee ID
                  </label>

                  <input
                    type="text"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value)}
                    placeholder="Enter employee ID"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Employee Name
                  </label>

                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter employee name"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Department
                  </label>

                  <select
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-black outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">Select department</option>

                    {departments.map((department) => (
                      <option
                        key={department.id}
                        value={department.id}
                      >
                        {department.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Role
                  </label>

                  <input
                    type="text"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Enter employee role"
                    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm text-black outline-none transition placeholder:text-gray-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleAddEmployee}
                  disabled={saving}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
                >
                  {saving ? "Adding..." : "Add Employee"}
                </button>
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left">
                <thead className="border-b border-gray-200 bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Employee ID
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Employee
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Department
                    </th>

                    <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-gray-500">
                      Role
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-12 text-center text-sm text-gray-500"
                      >
                        Loading employees...
                      </td>
                    </tr>
                  ) : employees.length === 0 ? (
                    <tr>
                      <td
                        colSpan={4}
                        className="px-6 py-12 text-center"
                      >
                        <p className="text-sm font-medium text-gray-500">
                          No employees found
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          Click "Add Employee" to add an employee.
                        </p>
                      </td>
                    </tr>
                  ) : (
                    employees.map((employee) => (
                      <tr
                        key={employee.id}
                        className="border-b border-gray-100 last:border-0"
                      >
                        <td className="px-6 py-5 text-sm font-medium text-gray-900">
                          {employee.employee_id}
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-900">
                          {employee.name}
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-600">
                          {getDepartmentName(employee.department_id)}
                        </td>

                        <td className="px-6 py-5 text-sm text-gray-600">
                          {employee.role}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}