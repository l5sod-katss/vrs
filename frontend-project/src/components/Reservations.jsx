import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import api from "./api";

function Reservations() {
  const [reservations, setReservations] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState({
    customer_id: "",
    vehicle_id: "",
    reservation_date: "",
    start_date: "",
    end_date: "",
    reservation_status: "Pending",
    created_by: 1,
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadReservations();
    loadCustomers();
    loadVehicles();
  }, []);

  const loadReservations = async () => {
    const res = await api.get("/reservations");
    setReservations(res.data);
  };

  const loadCustomers = async () => {
    const res = await api.get("/customers");
    setCustomers(res.data);
  };

  const loadVehicles = async () => {
    const res = await api.get("/vehicles");
    setVehicles(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customer_id || !form.vehicle_id) return;

    if (editId) {
      await api.put(`/reservations/${editId}`, form);
      setEditId(null);
    } else {
      await api.post("/reservations", form);
    }

    setForm({
      customer_id: "",
      vehicle_id: "",
      reservation_date: "",
      start_date: "",
      end_date: "",
      reservation_status: "Pending",
      created_by: 1,
    });

    loadReservations();
  };

  const handleEdit = (r) => {
    setForm({
      customer_id: r.customer_id,
      vehicle_id: r.vehicle_id,
      reservation_date: r.reservation_date,
      start_date: r.start_date,
      end_date: r.end_date,
      reservation_status: r.reservation_status,
      created_by: r.created_by,
    });
    setEditId(r.reservation_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete reservation?")) return;
    await api.delete(`/reservations/${id}`);
    loadReservations();
  };

  return (
    <div className="flex">
      <Navbar />
      <div className="ml-64 flex-1 p-6 bg-slate-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Reservations</h1>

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
              value={form.reservation_date}
              onChange={(e) => setForm({ ...form, reservation_date: e.target.value })}
              required
            />
            <input
              type="date"
              className="p-2 border rounded flex-1"
              value={form.start_date}
              onChange={(e) => setForm({ ...form, start_date: e.target.value })}
            />
            <input
              type="date"
              className="p-2 border rounded flex-1"
              value={form.end_date}
              onChange={(e) => setForm({ ...form, end_date: e.target.value })}
            />
            <select
              className="p-2 border rounded flex-1"
              value={form.reservation_status}
              onChange={(e) => setForm({ ...form, reservation_status: e.target.value })}
            >
              <option>Pending</option>
              <option>Confirmed</option>
              <option>Cancelled</option>
            </select>
          </div>
          <button type="submit" className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">
            {editId ? "Update" : "Add"} Reservation
          </button>
        </form>

        {/* Table */}
        <div className="bg-white rounded-xl shadow overflow-auto">
          <table className="w-full">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Customer</th>
                <th>Vehicle</th>
                <th>Reservation Date</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {reservations.map((r) => (
                <tr key={r.reservation_id}>
                  <td className="p-2">{r.fullname}</td>
                  <td>{r.platenumber}</td>
                  <td>{r.reservation_date}</td>
                  <td>{r.start_date}</td>
                  <td>{r.end_date}</td>
                  <td>{r.reservation_status}</td>
                  <td className="flex gap-2">
                    <button
                      className="px-2 py-1 bg-yellow-500 text-white rounded"
                      onClick={() => handleEdit(r)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-2 py-1 bg-red-600 text-white rounded"
                      onClick={() => handleDelete(r.reservation_id)}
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

export default Reservations;