// frontend/src/pages/Rentals.jsx
import { useEffect, useState } from "react";
import { Calendar, Package } from "lucide-react";

export default function Rentals() {
  const [rentals, setRentals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRentals() {
      try {
        const res = await fetch("http://127.0.0.1:4000/api/reports/rentals");
        const data = await res.json();
        if (data.ok) {
          setRentals(data.rentals || []);
        }
      } catch (err) {
        console.error("Error fetching rentals:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchRentals();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading rentals...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📦 Rentals</h1>
      {rentals.length === 0 ? (
        <p className="text-gray-500">No rentals found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">Rental ID</th>
                <th className="p-3 text-left">Patient ID</th>
                <th className="p-3 text-left">Equipment ID</th>
                <th className="p-3 text-left">Issue Date</th>
              </tr>
            </thead>
            <tbody>
              {rentals.map((r, i) => (
                <tr key={i} className="hover:bg-gray-100 border-b">
                  <td className="p-3">{r.rental_id}</td>
                  <td className="p-3">{r.patient_id}</td>
                  <td className="p-3 flex items-center gap-2">
                    <Package size={16} /> {r.equipment_id}
                  </td>
                  <td className="p-3 flex items-center gap-2">
                    <Calendar size={16} /> {r.issue_date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
