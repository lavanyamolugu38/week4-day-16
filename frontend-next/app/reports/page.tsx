"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, FileText, TrendingUp, Users, Clock, CheckCircle } from "lucide-react";

export default function ReportsPage() {

  const router = useRouter();

  const projectReports = [
    {
      id: 1,
      project: "WorkHub",
      completed: 24,
      pending: 6,
      hours: 128,
      progress: "80%",
    },
    {
      id: 2,
      project: "Employee Portal",
      completed: 18,
      pending: 2,
      hours: 96,
      progress: "90%",
    },
    {
      id: 3,
      project: "Payroll System",
      completed: 12,
      pending: 8,
      hours: 84,
      progress: "60%",
    },
  ];


  const employeePerformance = [
    {
      name: "Lavanya",
      tasks: 25,
      hours: 120,
      performance: "Excellent",
    },
    {
      name: "Rahul",
      tasks: 20,
      hours: 105,
      performance: "Good",
    },
    {
      name: "Priya",
      tasks: 18,
      hours: 95,
      performance: "Good",
    },
  ];


  return (

    <div className="min-h-screen bg-slate-100 p-8">


      {/* Header */}

      <div className="flex justify-between items-center">


        <div>

          <h1 className="text-4xl font-bold text-slate-800">
            Reports
          </h1>

          <p className="text-gray-500 mt-2">
            Project analytics and employee performance overview
          </p>

        </div>


        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-lg"
        >

          <ArrowLeft size={18}/>

          Dashboard

        </button>


      </div>




      {/* Statistics Cards */}


      <div className="grid grid-cols-4 gap-6 mt-8">


        <div className="bg-white rounded-xl shadow p-6">

          <div className="flex justify-between">

            <p className="text-gray-500">
              Total Projects
            </p>

            <FileText className="text-indigo-600"/>

          </div>


          <h2 className="text-4xl font-bold text-indigo-600 mt-3">
            12
          </h2>

        </div>



        <div className="bg-white rounded-xl shadow p-6">

          <div className="flex justify-between">

            <p className="text-gray-500">
              Completed Tasks
            </p>

            <CheckCircle className="text-green-600"/>

          </div>


          <h2 className="text-4xl font-bold text-green-600 mt-3">
            54
          </h2>

        </div>



        <div className="bg-white rounded-xl shadow p-6">

          <div className="flex justify-between">

            <p className="text-gray-500">
              Employees
            </p>

            <Users className="text-blue-600"/>

          </div>


          <h2 className="text-4xl font-bold text-blue-600 mt-3">
            25
          </h2>

        </div>



        <div className="bg-white rounded-xl shadow p-6">

          <div className="flex justify-between">

            <p className="text-gray-500">
              Working Hours
            </p>

            <Clock className="text-orange-600"/>

          </div>


          <h2 className="text-4xl font-bold text-orange-600 mt-3">
            308
          </h2>

        </div>


      </div>





      {/* Project Progress Table */}


      <div className="bg-white rounded-xl shadow mt-8 overflow-hidden">


        <div className="p-6 flex items-center gap-3 border-b">

          <TrendingUp className="text-indigo-600"/>

          <h2 className="text-2xl font-bold">
            Project Progress
          </h2>

        </div>



        <table className="w-full">


          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">
                Project
              </th>

              <th className="p-4 text-left">
                Completed
              </th>

              <th className="p-4 text-left">
                Pending
              </th>

              <th className="p-4 text-left">
                Hours
              </th>

              <th className="p-4 text-left">
                Progress
              </th>

            </tr>

          </thead>



          <tbody>


          {
            projectReports.map((project)=>(

              <tr
                key={project.id}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4 font-semibold">
                  {project.project}
                </td>


                <td className="p-4 text-green-600 font-bold">
                  {project.completed}
                </td>


                <td className="p-4 text-orange-600 font-bold">
                  {project.pending}
                </td>


                <td className="p-4">
                  {project.hours} hrs
                </td>


                <td className="p-4 text-indigo-600 font-bold">
                  {project.progress}
                </td>


              </tr>

            ))
          }


          </tbody>


        </table>


      </div>





      {/* Employee Performance */}



      <div className="bg-white rounded-xl shadow mt-8 overflow-hidden">


        <div className="p-6">

          <h2 className="text-2xl font-bold">
            Employee Performance
          </h2>

        </div>



        <table className="w-full">


          <thead className="bg-slate-800 text-white">

            <tr>

              <th className="p-4 text-left">
                Employee
              </th>

              <th className="p-4 text-left">
                Tasks Completed
              </th>

              <th className="p-4 text-left">
                Hours
              </th>

              <th className="p-4 text-left">
                Performance
              </th>

            </tr>

          </thead>


          <tbody>


          {
            employeePerformance.map((emp,index)=>(

              <tr
                key={index}
                className="border-b hover:bg-slate-50"
              >

                <td className="p-4 font-semibold">
                  {emp.name}
                </td>


                <td className="p-4">
                  {emp.tasks}
                </td>


                <td className="p-4">
                  {emp.hours} hrs
                </td>


                <td className="p-4">

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold">
                    {emp.performance}
                  </span>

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