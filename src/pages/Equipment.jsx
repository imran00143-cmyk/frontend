// frontend/src/pages/Equipment.jsx
import { useEffect, useState } from "react";
import { Package, Info, Plus } from "lucide-react";
import { Link } from "react-router-dom";

export default function Equipment() {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEquipment() {
      try {
        const res = await fetch("http://127.0.0.1:4000/api/reports/equipment");
        const data = await res.json();
        if (data.ok) {
          setEquipment(data.equipment || []);
        }
      } catch (err) {
        console.error("Error fetching equipment:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchEquipment();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading equipment...</p>;
  }

  return (
    <div>
      {/* Header with Add button */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">🛠 Equipment</h1>
        <Link
          to="/equipment/new"
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          <Plus size={18} /> Add Equipment
        </Link>
      </div>

      {equipment.length === 0 ? (
        <p className="text-gray-500">No equipment found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Serial No</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {equipment.map((e, i) => (
                <tr key={i} className="hover:bg-gray-100 border-b">
                  <td className="p-3">{e.equipment_id}</td>
                  <td className="p-3 flex items-center gap-2">
                    <Package size={16} /> {e.name || e.equipment_name}
                  </td>
                  <td className="p-3">{e.serial_number}</td>
                  <td className="p-3 flex items-center gap-2">
                    <Info size={16} />{" "}
                    <span
                      className={`px-2 py-1 rounded text-white ${
                        e.status === "Available"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >
                      {e.status || e.condition}
                    </span>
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
