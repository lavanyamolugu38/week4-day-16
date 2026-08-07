"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

export default function EmployeesPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");

  const employees = [
    {
      id: 1,
      name: "Lavanya",
      email: "lavanya@workhub.com",
      role: "Frontend Developer",
      department: "Development",
      status: "Active",
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@workhub.com",
      role: "Backend Developer",
      department: "Development",
      status: "Active",
    },
    {
      id: 3,
      name: "Priya",
      email: "priya@workhub.com",
      role: "UI Designer",
      department: "Design",
      status: "Inactive",
    },
    {
      id: 4,
      name: "Kiran",
      email: "kiran@workhub.com",
      role: "Tester",
      department: "QA",
      status: "Active",
    },
  ];

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );


  return (
    <div className="min-h-screen bg-slate-100 p-8">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            Employees
          </h1>

          <p className="text-gray-500 mt-2">
            Manage employee information and roles
          </p>
        </div>


        <button
          onClick={() => router.push("/dashboard")}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
        >
          ← Dashboard
        </button>

      </div>



      {/* Statistics Cards */}


      <div className="grid grid-cols-4 gap-6 mt-8">


        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">
            Total Employees
          </p>

          <h2 className="text-4xl font-bold text-indigo-600 mt-2">
            25
          </h2>
        </div>



        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">
            Active
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            20
          </h2>
        </div>



        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">
            Departments
          </p>

          <h2 className="text-4xl font-bold text-indigo-600 mt-2">
            6
          </h2>
        </div>



        <div className="bg-white rounded-xl shadow p-6">
          <p className="text-gray-500">
            New Joiners
          </p>

          <h2 className="text-4xl font-bold text-indigo-600 mt-2">
            4
          </h2>
        </div>


      </div>



      {/* Search + Add Button */}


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
            onChange={(e)=>setSearch(e.target.value)}
            className="border rounded-lg py-2 pl-10 pr-4 w-full"
          />

        </div>



        <button
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
        >

          <Plus size={18}/>

          Add Employee

        </button>


      </div>




      {/* Employee Table */}


      <div className="bg-white rounded-xl shadow mt-8 overflow-hidden">


        <table className="w-full">


          <thead className="bg-slate-800 text-white">


            <tr>

              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Role
              </th>

              <th className="p-4 text-left">
                Department
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>


          </thead>



          <tbody>


          {
            filteredEmployees.map((employee)=>(

              <tr
                key={employee.id}
                className="border-b hover:bg-slate-50"
              >


                <td className="p-4 font-semibold">
                  {employee.name}
                </td>


                <td className="p-4">
                  {employee.email}
                </td>


                <td className="p-4">
                  {employee.role}
                </td>


                <td className="p-4">
                  {employee.department}
                </td>


                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      employee.status==="Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                    }`}
                  >
                    {employee.status}
                  </span>

                </td>



                <td className="p-4">

                  <div className="flex justify-center gap-3">


                    <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700">

                      <Pencil size={18}/>

                    </button>


                    <button className="bg-red-600 text-white p-2 rounded-lg hover:bg-red-700">

                      <Trash2 size={18}/>

                    </button>


                  </div>

                </td>


              </tr>

            ))
          }


          </tbody>


        </table>


      </div>


    </div>
  );
}