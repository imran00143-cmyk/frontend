import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function EquipmentForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    equipment_id: "",
    name: "",
    serial_number: "",
    manufacturing_date: "",
    expiry_date: "",
    remarks: "",
    source: "Purchased",
    status: "Available",
    last_maintenance: "",
    condition: "Good",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://127.0.0.1:4000/api/equipment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form }),
      });

      const data = await res.json();
      if (data.ok) {
        alert("✅ Equipment added successfully!");
        navigate("/equipment"); // redirect to list
      } else {
        alert("❌ Error: " + data.error);
      }
    } catch (err) {
      console.error("Error adding equipment:", err);
      alert("Server error");
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold mb-6 text-center">➕ Add New Equipment</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <input
          type="text"
          name="equipment_id"
          placeholder="Equipment ID"
          value={form.equipment_id}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Equipment Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="serial_number"
          placeholder="Serial Number"
          value={form.serial_number}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <div className="flex space-x-4">
          <div className="flex-1">
            <label className="block text-sm">Manufacturing Date</label>
            <input
              type="date"
              name="manufacturing_date"
              value={form.manufacturing_date}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm">Expiry Date</label>
            <input
              type="date"
              name="expiry_date"
              value={form.expiry_date}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>

        <textarea
          name="remarks"
          placeholder="Remarks"
          value={form.remarks}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        ></textarea>

        <select
          name="source"
          value={form.source}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option>Purchased</option>
          <option>Donated</option>
        </select>

        <select
          name="status"
          value={form.status}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option>Available</option>
          <option>Rented</option>
          <option>Under Maintenance</option>
        </select>

        <input
          type="date"
          name="last_maintenance"
          value={form.last_maintenance}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <select
          name="condition"
          value={form.condition}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option>Good</option>
          <option>Damaged</option>
          <option>Broken</option>
        </select>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Save Equipment
        </button>
      </form>
    </div>
  );
}
