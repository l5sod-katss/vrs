import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import api from "./api";

function Rentals() {
  const [rentals, setRentals] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    customer_id: "",
    vehicle_id: "",
    rental_date: "",
    return_date: "",
    rental_fee: "",
    rental_status: "Ongoing",
    processed_by: 1,
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadRentals();
    loadCustomers();
    loadVehicles();
  }, []);

  const loadRentals = async () => {
    try {
      const res = await api.get("/rentals");
      setRentals(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadCustomers = async () => {
    try {
      const res = await api.get("/customers");
      setCustomers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const loadVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customer_id || !form.vehicle_id) return;

    try {
      if (editId) {
        await api.put(`/rentals/${editId}`, form);
        setEditId(null);
      } else {
        await api.post("/rentals", form);
      }

      setForm({
        customer_id: "",
        vehicle_id: "",
        rental_date: "",
        return_date: "",
        rental_fee: "",
        rental_status: "Ongoing",
        processed_by: 1,
      });

      loadRentals();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (r) => {
    setForm({
      customer_id: r.customer_id,
      vehicle_id: r.vehicle_id,
      rental_date: r.rental_date,
      return_date: r.return_date,
      rental_fee: r.rental_fee,
      rental_status: r.rental_status,
      processed_by: r.processed_by,
    });
    setEditId(r.rental_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this rental?")) return;
    try {
      await api.delete(`/rentals/${id}`);
      loadRentals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex">
      <Navbar />
      <div className="ml-64 flex-1 p-6 bg-slate-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Rentals</h1>

        {/* Form */}
        <form className="mb-4 bg-white p-4 rounded shadow" onSubmit={handleSubmit}>
          <div className="flex flex-wrap gap-2">
            <select
              className="p-2 border rounded flex-1"
              value={form.customer_id}
              onChange={(e) => setForm({ ...form, customer_id: e.target.value })}
              required
            >
              <option value="">Select Customer</option>
              {customers.map((c) => (
                <option key={c.customer_id} value={c.customer_id}>
                  {c.fullname}
                </option>
              ))}
            </select>

            <select
              className="p-2 border rounded flex-1"
              value={form.vehicle_id}
              onChange={(e) => setForm({ ...form, vehicle_id: e.target.value })}
              required
            >
              <option value="">Select Vehicle</option>
              {vehicles.map((v) => (
                <option key={v.vehicle_id} value={v.vehicle_id}>
                  {v.platenumber}
                </option>
              ))}
            </select>

            <input
              type="date"
              className="p-2 border rounded flex-1"
              value={form.rental_date}
              onChange={(e) => setForm({ ...form, rental_date: e.target.value })}
              required
            />

            <input
              type="date"
              className="p-2 border rounded flex-1"
              value={form.return_date}
              onChange={(e) => setForm({ ...form, return_date: e.target.value })}
            />

            <input
              type="number"
              className="p-2 border rounded flex-1"
              placeholder="Rental Fee"
              value={form.rental_fee}
              onChange={(e) => setForm({ ...form, rental_fee: e.target.value })}
              required
            />

            <select
              className="p-2 border rounded flex-1"
              value={form.rental_status}
              onChange={(e) => setForm({ ...form, rental_status: e.target.value })}
            >
              <option>Ongoing</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>

          <button type="submit" className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">
            {editId ? "Update" : "Add"} Rental
          </button>
        </form>

        {/* Table */}
        <div className="bg-white rounded-xl shadow overflow-auto">
          <table className="w-full">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Customer</th>
                <th>Vehicle</th>
                <th>Rental Date</th>
                <th>Return Date</th>
                <th>Fee</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {rentals.map((r) => (
                <tr key={r.rental_id}>
                  <td className="p-2">{r.fullname}</td>
                  <td>{r.platenumber}</td>
                  <td>{r.rental_date}</td>
                  <td>{r.return_date}</td>
                  <td>{r.rental_fee}</td>
                  <td>{r.rental_status}</td>
                  <td className="flex gap-2">
                    <button
                      className="px-2 py-1 bg-yellow-500 text-white rounded"
                      onClick={() => handleEdit(r)}
                    >
                      Edit
                    </button>

                    <button
                      className="px-2 py-1 bg-red-600 text-white rounded"
                      onClick={() => handleDelete(r.rental_id)}
                    >
                      Delete
                    </button>
                  </td>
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