import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 shadow">
      <ul className="flex space-x-6">
        <li>
          <Link to="/summary" className="hover:underline">Dashboard</Link>
        </li>
        <li>
          <Link to="/patients" className="hover:underline">Patients</Link>
        </li>
        <li>
          <Link to="/equipment" className="hover:underline">Equipment</Link>
        </li>
        <li>
          <Link to="/rentals" className="hover:underline">Rentals</Link>
        </li>
        <li>
          <Link to="/returns" className="hover:underline">Returns</Link>
        </li>
      </ul>
    </nav>
  );
}
