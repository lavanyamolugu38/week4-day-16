"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { User, Lock, Bell, Palette, ArrowLeft, Save } from "lucide-react";

export default function SettingsPage() {

  const router = useRouter();

  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);


  return (

    <div className="min-h-screen bg-slate-100 p-8">


      {/* Header */}

      <div className="flex justify-between items-center">


        <div>

          <h1 className="text-4xl font-bold text-slate-800">
            Settings
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your WorkHub account preferences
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





      {/* Profile Settings */}


      <div className="grid grid-cols-3 gap-6 mt-8">


        {/* Account */}


        <div className="bg-white rounded-xl shadow p-6">


          <div className="flex items-center gap-3 mb-5">

            <User className="text-indigo-600"/>

            <h2 className="text-xl font-bold">
              Profile
            </h2>

          </div>



          <label className="text-gray-600">
            Name
          </label>


          <input
            value="Lavanya"
            readOnly
            className="border rounded-lg p-3 w-full mt-2 mb-4"
          />



          <label className="text-gray-600">
            Email
          </label>


          <input
            value="lavanya@workhub.com"
            readOnly
            className="border rounded-lg p-3 w-full mt-2"
          />


        </div>





        {/* Password */}


        <div className="bg-white rounded-xl shadow p-6">


          <div className="flex items-center gap-3 mb-5">

            <Lock className="text-red-600"/>

            <h2 className="text-xl font-bold">
              Security
            </h2>

          </div>



          <label className="text-gray-600">
            Current Password
          </label>


          <input
            type="password"
            placeholder="Enter password"
            className="border rounded-lg p-3 w-full mt-2 mb-4"
          />



          <label className="text-gray-600">
            New Password
          </label>


          <input
            type="password"
            placeholder="New password"
            className="border rounded-lg p-3 w-full mt-2"
          />


        </div>





        {/* Preferences */}


        <div className="bg-white rounded-xl shadow p-6">


          <div className="flex items-center gap-3 mb-5">


            <Palette className="text-purple-600"/>


            <h2 className="text-xl font-bold">
              Preferences
            </h2>


          </div>



          <div className="flex justify-between items-center mb-6">

            <span>
              Dark Mode
            </span>


            <button
              onClick={()=>setDarkMode(!darkMode)}
              className={`w-12 h-6 rounded-full ${
                darkMode
                ? "bg-indigo-600"
                : "bg-gray-300"
              }`}
            >

              <div
                className={`bg-white w-5 h-5 rounded-full transition ${
                  darkMode
                  ? "translate-x-6"
                  : "translate-x-1"
                }`}
              />

            </button>


          </div>




          <div className="flex justify-between items-center">


            <span>
              Notifications
            </span>


            <button
              onClick={()=>setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full ${
                notifications
                ? "bg-green-600"
                : "bg-gray-300"
              }`}
            >

              <div
                className={`bg-white w-5 h-5 rounded-full transition ${
                  notifications
                  ? "translate-x-6"
                  : "translate-x-1"
                }`}
              />


            </button>


          </div>



        </div>


      </div>





      {/* Notification Settings */}



      <div className="bg-white rounded-xl shadow mt-8 p-6">


        <div className="flex items-center gap-3 mb-5">


          <Bell className="text-orange-600"/>


          <h2 className="text-2xl font-bold">
            Notification Settings
          </h2>


        </div>




        <div className="grid grid-cols-3 gap-6">


          <div className="border rounded-lg p-4">

            <h3 className="font-bold">
              Email Alerts
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Receive project updates through email
            </p>

          </div>



          <div className="border rounded-lg p-4">

            <h3 className="font-bold">
              Task Updates
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Get notified when tasks change
            </p>

          </div>



          <div className="border rounded-lg p-4">

            <h3 className="font-bold">
              Timesheet Alerts
            </h3>

            <p className="text-gray-500 text-sm mt-2">
              Receive timesheet reminders
            </p>

          </div>


        </div>



      </div>





      {/* Save Button */}



      <div className="mt-8 flex justify-end">


        <button
          className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
        >

          <Save size={18}/>

          Save Changes

        </button>


      </div>



    </div>

  );
}