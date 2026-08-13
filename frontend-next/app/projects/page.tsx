
import Sidebar from "@/components/Sidebar";

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        <header className="border-b border-gray-200 bg-white px-8 py-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Projects
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your WorkHub projects
          </p>
        </header>

        <section className="p-8">
          <div className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              Projects
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Project information will appear here.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
