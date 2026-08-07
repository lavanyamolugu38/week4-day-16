"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  Clock,
  Users,
  FileText,
  Settings,
  LogOut
} from "lucide-react";


export default function Sidebar() {


  const menu = [

    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard
    },

    {
      name: "Projects",
      path: "/projects",
      icon: FolderKanban
    },

    {
      name: "Tasks",
      path: "/tasks",
      icon: CheckSquare
    },

    {
      name: "Timesheet",
      path: "/timesheets",
      icon: Clock
    },

    {
      name: "Employees",
      path: "/employees",
      icon: Users
    },

    {
      name: "Reports",
      path: "/reports",
      icon: FileText
    },

    {
      name: "Settings",
      path: "/settings",
      icon: Settings
    }

  ];



  function logout(){

    localStorage.removeItem("token");

    window.location.href="/login";

  }



  return (

    <aside className="w-64 min-h-screen bg-white shadow-lg p-5">


      <h1 className="text-2xl font-bold text-indigo-600 mb-8">
        WorkHub
      </h1>



      <div className="space-y-2">


        {
          menu.map((item)=>{


            const Icon = item.icon;


            return (

              <Link

                key={item.name}

                href={item.path}

                className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 hover:bg-indigo-100 hover:text-indigo-600"

              >

                <Icon size={20}/>

                <span>
                  {item.name}
                </span>


              </Link>

            );


          })
        }


      </div>




      <button

        onClick={logout}

        className="mt-8 w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-100"

      >

        <LogOut size={20}/>

        <span>
          Logout
        </span>


      </button>



    </aside>

  );

}