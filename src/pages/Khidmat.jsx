import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function Khidmat() {
  const [summary, setSummary] = useState(null);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true); // 🌙 state for dark/light
  const [formData, setFormData] = useState({
    name: "",
    father_name: "",
    age: "",
    contact: "",
    adhar_number: "",
    rsby_number: "",
    required_equipment_remark: ""
  
  });

  const COLORS = ["#60A5FA", "#34D399", "#FBBF24", "#F472B6"];

  // Fetch summary
  useEffect(() => {
    async function fetchSummary() {
      try {
        const res = await fetch("http://127.0.0.1:4000/api/reports/summary");
        const data = await res.json();
        if (data.ok) setSummary(data.summary);
      } catch (err) {
        console.error("Error fetching summary:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchSummary();
  }, []);

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://127.0.0.1:4000/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.ok) {
        alert("✅ Patient added successfully!");
        setFormData({
          name: "",
          father_name: "",
          age: "",
          contact: "",
          adhar_number: "",
          rsby_number: "",
	  required_equipment_remark: "",
        });
      } else {
        alert("❌ Failed to add patient: " + data.error);
      }
    } catch (err) {
      console.error("Error adding patient:", err);
    }
  };

  return (
    <div
      className={`min-h-screen p-10 transition-colors duration-500 ${
        darkMode
          ? "bg-gradient-to-r from-gray-900 via-gray-800 to-black text-gray-100"
          : "bg-gradient-to-r from-gray-100 via-gray-200 to-white text-gray-900"
      }`}
    >
      {/* Header with toggle */}
      <div className="flex justify-between items-center mb-10">
        <h1
          className={`text-4xl font-extrabold ${
            darkMode ? "text-blue-400" : "text-blue-700"
          }`}
        >
          Khidmat - Public Access
        </h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded font-semibold transition ${
            darkMode
              ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>

<button
  onClick={() => navigate("/")}
  className="px-4 py-2 rounded font-semibold transition bg-green-500 text-white hover:bg-green-400"
>
  🏠 Home
</button>




      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Dashboard Summary + Charts */}
        <div
          className={`backdrop-blur-xl rounded-xl shadow-lg p-6 transition ${
            darkMode ? "bg-gray-800/70" : "bg-white/80"
          }`}
        >
          <h2 className="text-2xl font-bold mb-4">📊 Dashboard</h2>
          {loading ? (
            <p className="opacity-70">Loading summary...</p>
          ) : summary ? (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-lg text-center bg-blue-500/20 hover:scale-105 transition">
                  <h3 className="font-bold text-blue-400">Patients</h3>
                  <p className="text-3xl">{summary.totalPatients}</p>
                </div>
                <div className="p-4 rounded-lg text-center bg-green-500/20 hover:scale-105 transition">
                  <h3 className="font-bold text-green-400">Equipment</h3>
                  <p className="text-3xl">{summary.totalEquipment}</p>
                </div>
                <div className="p-4 rounded-lg text-center bg-yellow-500/20 hover:scale-105 transition">
                  <h3 className="font-bold text-yellow-400">Rentals</h3>
                  <p className="text-3xl">{summary.totalRentals}</p>
                </div>
                <div className="p-4 rounded-lg text-center bg-pink-500/20 hover:scale-105 transition">
                  <h3 className="font-bold text-pink-400">Returns</h3>
                  <p className="text-3xl">{summary.totalReturns}</p>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="h-64 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: "Patients", value: summary.totalPatients },
                        { name: "Equipment", value: summary.totalEquipment },
                        { name: "Rentals", value: summary.totalRentals },
                        { name: "Returns", value: summary.totalReturns },
                      ]}
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                      label
                    >
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? "#1f2937" : "#f9fafb",
                        color: darkMode ? "#fff" : "#000",
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart */}
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={[
                      {
                        name: "Equipment",
                        Available: summary.availableEquipment || 0,
                        Rented: summary.rentedEquipment || 0,
                      },
                    ]}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke={darkMode ? "#374151" : "#D1D5DB"}
                    />
                    <XAxis
                      dataKey="name"
                      stroke={darkMode ? "#9CA3AF" : "#111827"}
                    />
                    <YAxis stroke={darkMode ? "#9CA3AF" : "#111827"} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: darkMode ? "#1f2937" : "#f9fafb",
                        color: darkMode ? "#fff" : "#000",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="Available" fill="#10B981" />
                    <Bar dataKey="Rented" fill="#EF4444" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <p className="text-red-400">Failed to load summary</p>
          )}
        </div>

        {/* Patient Entry Form */}
        <div
          className={`backdrop-blur-xl rounded-xl shadow-lg p-6 transition ${
            darkMode ? "bg-gray-800/70" : "bg-white/80"
          }`}
        >
          <h2 className="text-2xl font-bold mb-4">📝 Add New Patient</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            {["name", "father_name", "age", "contact", "adhar_number", "rsby_number", "required_equipment_remark"].map(
              (field, i) => (
                <input
                  key={i}
                  type={field === "age" ? "number" : "text"}
                  placeholder={
                    field === "father_name"
                      ? "Father's Name"
                      : field.replace("_", " ").toUpperCase()
                  }
                  value={formData[field]}
                  onChange={(e) =>
                    setFormData({ ...formData, [field]: e.target.value })
                  }
                  className={`w-full p-2 border rounded transition ${
                    darkMode
                      ? "bg-gray-900 text-gray-100 border-gray-700"
                      : "bg-gray-50 text-gray-900 border-gray-300"
                  }`}
                />
              )
            )}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Add Patient
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
