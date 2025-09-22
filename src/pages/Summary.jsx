// frontend/src/pages/Summary.jsx
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  Stethoscope,
  Package,
  RefreshCw,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function Summary() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await fetch("http://127.0.0.1:4000/api/reports/summary");
        const data = await res.json();
        if (data.ok) {
          setSummary(data.summary);
        }
      } catch (err) {
        console.error("Error fetching summary:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading summary...</p>;
  }

  if (!summary) {
    return <p className="text-red-500">Failed to load summary.</p>;
  }

  const pieData = [
    { name: "Available", value: summary.availableEquipment || 0 },
    { name: "Rented", value: summary.rentedEquipment || 0 },
  ];

  const total = pieData.reduce((sum, item) => sum + item.value, 0);
  const colors = ["#4ade80", "#60a5fa"];

  const cards = [
    { title: "Total Patients", value: summary.totalPatients, icon: <Users /> },
    { title: "Total Equipment", value: summary.totalEquipment, icon: <Stethoscope /> },
    { title: "Total Rentals", value: summary.totalRentals, icon: <Package /> },
    { title: "Total Returns", value: summary.totalReturns, icon: <RefreshCw /> },
    { title: "Available Equipment", value: summary.availableEquipment, icon: <CheckCircle /> },
    { title: "Rented Equipment", value: summary.rentedEquipment, icon: <XCircle /> },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        📊 Dashboard
      </h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {cards.map((card, i) => (
          <div
            key={i}
            className="flex items-center p-6 bg-white rounded-xl shadow hover:shadow-lg transition"
          >
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full mr-4">
              {card.icon}
            </div>
            <div>
              <h2 className="text-lg font-semibold">{card.title}</h2>
              <p className="text-2xl font-bold text-blue-700">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Equipment Pie Chart */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Equipment Status</h2>
        <div style={{ width: "100%", height: "350px" }}>
          {total === 0 ? (
            <p className="text-gray-500 text-center mt-16">
              No equipment data available
            </p>
          ) : (
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={120}
                  dataKey="value"
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={colors[index % colors.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
