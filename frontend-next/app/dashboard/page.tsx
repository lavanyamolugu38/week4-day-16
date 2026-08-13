
import Sidebar from "@/components/Sidebar";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        {/* Header */}
        <header className="border-b border-gray-200 bg-white px-8 py-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your WorkHub activities
          </p>
        </header>

        {/* Dashboard Content */}
        <section className="p-8">
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Welcome to WorkHub
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Select an option from the navigation menu to continue.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

