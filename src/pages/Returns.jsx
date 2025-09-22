// frontend/src/pages/Returns.jsx
import { useEffect, useState } from "react";
import { CalendarCheck2, RotateCcw } from "lucide-react";

export default function Returns() {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchReturns() {
      try {
        const res = await fetch("http://127.0.0.1:4000/api/reports/returns");
        const data = await res.json();
        if (data.ok) {
          setReturns(data.returns || []);
        }
      } catch (err) {
        console.error("Error fetching returns:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchReturns();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading returns...</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">🔄 Returns</h1>
      {returns.length === 0 ? (
        <p className="text-gray-500">No returns found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow rounded-lg">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-3 text-left">Return ID</th>
                <th className="p-3 text-left">Rental ID</th>
                <th className="p-3 text-left">Return Date</th>
                <th className="p-3 text-left">Condition</th>
              </tr>
            </thead>
            <tbody>
              {returns.map((ret, i) => (
                <tr key={i} className="hover:bg-gray-100 border-b">
                  <td className="p-3">{ret.return_id}</td>
                  <td className="p-3 flex items-center gap-2">
                    <RotateCcw size={16} /> {ret.rental_id}
                  </td>
                  <td className="p-3 flex items-center gap-2">
                    <CalendarCheck2 size={16} /> {ret.return_date}
                  </td>
                  <td className="p-3">{ret.condition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
