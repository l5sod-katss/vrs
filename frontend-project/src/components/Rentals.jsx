import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import api from "./api";

function Rentals() {
  const [rentals, setRentals] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadRentals();
  }, []);

  const loadRentals = async () => {
    const res = await api.get("/rentals");
    setRentals(res.data);
  };

  const filtered = rentals.filter((r) =>
    r.fullname?.toLowerCase().includes(search.toLowerCase()) ||
    r.platenumber?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Navbar />

      <div className="ml-64 flex-1 p-6 bg-slate-100 min-h-screen">

        <h1 className="text-3xl font-bold mb-6">
          Rentals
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
                <th>Rental Date</th>
                <th>Return Date</th>
                <th>Fee</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((r) => (
                <tr key={r.rental_id}>
                  <td className="p-3">{r.fullname}</td>
                  <td>{r.platenumber}</td>
                  <td>{r.rental_date}</td>
                  <td>{r.return_date}</td>
                  <td>{r.rental_fee}</td>
                  <td>{r.rental_status}</td>
                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>
    </div>
  );
}

export default Rentals;