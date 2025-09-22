import { useEffect, useState } from "react";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPatients() {
      try {
        const res = await fetch("http://127.0.0.1:4000/api/reports/patients");
        const data = await res.json();
        if (data.ok) {
          setPatients(data.patients || []);
        }
      } catch (err) {
        console.error("Error fetching patients:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchPatients();
  }, []);

  if (loading) {
    return <p className="text-gray-500">Loading patients...</p>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Patients</h1>

      {patients.length === 0 ? (
        <p className="text-gray-500">No patients found.</p>
      ) : (
        <table className="w-full border-collapse bg-white shadow rounded-lg">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-2 border">ID</th>
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Age</th>
              <th className="p-2 border">Father's Name</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p, i) => (
              <tr key={i} className="hover:bg-gray-100">
                <td className="p-2 border">{p.patient_id}</td>
                <td className="p-2 border">{p.name}</td>
                <td className="p-2 border">{p.age}</td>
                <td className="p-2 border">{p.father_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
