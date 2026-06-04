import { useEffect, useState } from "react";
import api from "./api";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";

export default function Reports() {
  const [summary, setSummary] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadSummary();
  }, []);

  // Load summary data
  const loadSummary = async () => {
    try {
      const res = await api.get("/reports/summary");
      // Convert summary object to array for table
      const data = [
        { type: "Total Customers", value: res.data.customers },
        { type: "Total Vehicles", value: res.data.vehicles },
        { type: "Reservations", value: res.data.reservations },
        { type: "Rentals", value: res.data.rentals },
      ];
      setSummary(data);
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered rows based on search
  const filtered = summary.filter(
    (s) =>
      s.type.toLowerCase().includes(search.toLowerCase()) ||
      String(s.value).includes(search)
  );

  // Generate PDF
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Reports Summary", 14, 20);
    autoTable(doc, {
      startY: 30,
      head: [["Type", "Value"]],
      body: filtered.map((s) => [s.type, s.value]),
    });
    doc.save("reports.pdf");
  };

  return (
    <div className="flex">
      {/* Sidebar stays intact for SPA */}
      <div className="ml-64 flex-1 p-6 bg-slate-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Reports</h1>

        <div className="flex justify-between mb-4">
          <input
            type="text"
            placeholder="Search..."
            className="p-2 rounded border w-1/2"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-blue-600 text-white rounded"
            onClick={downloadPDF}
          >
            Download PDF
          </button>
        </div>

        <div className="bg-white rounded-xl shadow overflow-auto">
          <table className="w-full">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Type</th>
                <th className="p-2">Value</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, index) => (
                <tr key={index} className="border-b">
                  <td className="p-2">{row.type}</td>
                  <td className="p-2 font-bold">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}