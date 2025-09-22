import { Link, Outlet } from "react-router-dom";
import LogoutButton from "./LogoutButton"; // ✅ new component

export default function Layout() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-blue-700 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-blue-600">
          🏥 Hospital
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to="/patients" className="block p-2 rounded hover:bg-blue-600">
            Patients
          </Link>
          <Link to="/equipment" className="block p-2 rounded hover:bg-blue-600">
            Equipment
          </Link>
          <Link to="/rentals" className="block p-2 rounded hover:bg-blue-600">
            Rentals
          </Link>
          <Link to="/returns" className="block p-2 rounded hover:bg-blue-600">
            Returns
          </Link>
          <Link to="/summary" className="block p-2 rounded hover:bg-blue-600">
            Dashboard
          </Link>
        </nav>

        {/* ✅ Logout button at bottom */}
        <div className="p-4 border-t border-blue-600">
          <LogoutButton />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <Outlet /> {/* This will render the current page */}
      </main>
    </div>
  );
}
