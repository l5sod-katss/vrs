import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import api from "./api";

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = async () => {
    const res = await api.get("/reservations");
    setReservations(res.data);
  };

  const filtered = reservations.filter((r) =>
    r.fullname?.toLowerCase().includes(search.toLowerCase()) ||
    r.platenumber?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Navbar />

      <div className="ml-64 flex-1 p-6 bg-slate-100 min-h-screen">

        <h1 className="text-3xl font-bold mb-6">
          Reservations
        </h1>

        <input
          placeholder="Search..."
          className="w-full p-3 rounded border mb-4"
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="bg-white rounded-xl shadow overflow-auto">

          <table className="w-full">

            <thead className="bg-slate-200">
              <tr>
                <th className="p-3">Customer</th>
                <th>Vehicle</th>
                <th>Reservation Date</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((r) => (
                <tr key={r.reservation_id}>
                  <td className="p-3">{r.fullname}</td>
                  <td>{r.platenumber}</td>
                  <td>{r.reservation_date}</td>
                  <td>{r.start_date}</td>
                  <td>{r.end_date}</td>
                  <td>{r.reservation_status}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default Reservations;