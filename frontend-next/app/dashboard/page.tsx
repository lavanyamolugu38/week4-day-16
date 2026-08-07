import {
  FolderKanban,
  CheckSquare,
  Clock,
  CheckCircle,
  AlertCircle
} from "lucide-react";


export default function Dashboard() {


  const cards = [
    {
      title: "Total Projects",
      value: "12",
      icon: FolderKanban
    },
    {
      title: "Total Tasks",
      value: "48",
      icon: CheckSquare
    },
    {
      title: "Hours Logged",
      value: "168",
      icon: Clock
    },
    {
      title: "Approved",
      value: "20",
      icon: CheckCircle
    },
    {
      title: "Pending",
      value: "4",
      icon: AlertCircle
    }
  ];



  return (

    <div className="min-h-screen bg-gray-50 p-8">


      {/* Header */}

      <div className="bg-white rounded-2xl shadow p-8">


        <h1 className="text-3xl font-bold text-gray-800">
          WorkHub Dashboard
        </h1>


        <p className="text-gray-600 mt-3">
          Track projects, manage tasks, and monitor employee performance.
        </p>


        <p className="text-gray-600 mt-1">
          Stay organized and improve your team's productivity with WorkHub.
        </p>


      </div>





      {/* KPI Cards */}

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5 mt-8">


        {
          cards.map((card)=>{


            const Icon = card.icon;


            return (

              <div
                key={card.title}
                className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
              >

                <Icon
                  size={28}
                  className="text-indigo-600"
                />


                <p className="text-gray-600 mt-4">
                  {card.title}
                </p>


                <h2 className="text-4xl font-bold text-indigo-600 mt-2">
                  {card.value}
                </h2>


              </div>

            );


          })
        }


      </div>






      {/* Projects Table */}

      <div className="bg-white rounded-2xl shadow mt-8 p-6">


        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Recent Projects
        </h2>



        <table className="w-full">


          <thead>

            <tr className="bg-indigo-50">


              <th className="text-left p-4 text-indigo-700">
                Project
              </th>


              <th className="text-left p-4 text-indigo-700">
                Team
              </th>


              <th className="text-left p-4 text-indigo-700">
                Status
              </th>


              <th className="text-left p-4 text-indigo-700">
                Progress
              </th>


            </tr>

          </thead>




          <tbody>


            <tr className="border-b">


              <td className="p-4 font-medium">
                WorkHub Timesheet
              </td>


              <td className="p-4">
                Development
              </td>


              <td className="p-4">

                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Active
                </span>

              </td>


              <td className="p-4">


                <div className="w-full bg-gray-200 rounded-full h-2">

                  <div className="bg-indigo-600 h-2 rounded-full w-[75%]"></div>

                </div>


                <span className="text-indigo-600 font-semibold">
                  75%
                </span>


              </td>


            </tr>





            <tr className="border-b">


              <td className="p-4 font-medium">
                Employee Portal
              </td>


              <td className="p-4">
                HR
              </td>


              <td className="p-4">

                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  Completed
                </span>

              </td>


              <td className="p-4">


                <div className="w-full bg-gray-200 rounded-full h-2">

                  <div className="bg-indigo-600 h-2 rounded-full w-full"></div>

                </div>


                <span className="text-indigo-600 font-semibold">
                  100%
                </span>


              </td>


            </tr>





            <tr>


              <td className="p-4 font-medium">
                Payroll System
              </td>


              <td className="p-4">
                Finance
              </td>


              <td className="p-4">

                <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                  Pending
                </span>

              </td>


              <td className="p-4">


                <div className="w-full bg-gray-200 rounded-full h-2">

                  <div className="bg-indigo-600 h-2 rounded-full w-[40%]"></div>

                </div>


                <span className="text-indigo-600 font-semibold">
                  40%
                </span>


              </td>


            </tr>


          </tbody>


        </table>


      </div>







      {/* Activity */}

      <div className="bg-white rounded-2xl shadow mt-8 p-6">


        <h2 className="text-xl font-bold text-gray-800 mb-5">
          Recent Activity
        </h2>



        <div className="space-y-4">


          <div className="p-4 rounded-xl bg-green-50">
            ✅ Completed Login Module
          </div>


          <div className="p-4 rounded-xl bg-blue-50">
            📝 Updated Timesheet Entry
          </div>


          <div className="p-4 rounded-xl bg-purple-50">
            📁 Created New Project
          </div>


        </div>


      </div>


    </div>

  );

}