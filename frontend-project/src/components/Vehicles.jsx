import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import api from "./api";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    platenumber: "",
    brand: "",
    model: "",
    year: "",
    vehicletype: "",
    purchase_price: "",
    status: "",
  });
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadVehicles();
  }, []);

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
    try {
      if (editId) {
        await api.put(`/vehicles/${editId}`, form);
        setEditId(null);
      } else {
        await api.post("/vehicles", form);
      }
      setForm({
        platenumber: "",
        brand: "",
        model: "",
        year: "",
        vehicletype: "",
        purchase_price: "",
        status: "",
      });
      loadVehicles();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (v) => {
    setForm({
      platenumber: v.platenumber,
      brand: v.brand,
      model: v.model,
      year: v.year,
      vehicletype: v.vehicletype,
      purchase_price: v.purchase_price,
      status: v.status,
    });
    setEditId(v.vehicle_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;
    await api.delete(`/vehicles/${id}`);
    loadVehicles();
  };

  const filtered = vehicles.filter(
    (v) =>
      v.platenumber.toLowerCase().includes(search.toLowerCase()) ||
      v.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Navbar />
      <div className="ml-64 flex-1 p-6 bg-slate-100 min-h-screen">
        <h1 className="text-3xl font-bold mb-4">Vehicles</h1>

        <input
          placeholder="Search by plate or brand"
          className="w-full p-2 mb-4 rounded border"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <form className="mb-4 bg-white p-4 rounded shadow" onSubmit={handleSubmit}>
          <div className="flex flex-wrap gap-2">
            <input
              className="p-2 border rounded flex-1"
              placeholder="Plate Number"
              value={form.platenumber}
              onChange={(e) => setForm({ ...form, platenumber: e.target.value })}
              required
            />
            <input
              className="p-2 border rounded flex-1"
              placeholder="Brand"
              value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })}
              required
            />
            <input
              className="p-2 border rounded flex-1"
              placeholder="Model"
              value={form.model}
              onChange={(e) => setForm({ ...form, model: e.target.value })}
            />
            <input
              className="p-2 border rounded flex-1"
              placeholder="Year"
              value={form.year}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
            />
            <input
              className="p-2 border rounded flex-1"
              placeholder="Type"
              value={form.vehicletype}
              onChange={(e) => setForm({ ...form, vehicletype: e.target.value })}
            />
            <input
              className="p-2 border rounded flex-1"
              placeholder="Purchase Price"
              type="number"
              value={form.purchase_price}
              onChange={(e) => setForm({ ...form, purchase_price: e.target.value })}
            />
            <input
              className="p-2 border rounded flex-1"
              placeholder="Status"
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            />
          </div>
          <button type="submit" className="mt-2 px-4 py-2 bg-blue-600 text-white rounded">
            {editId ? "Update" : "Add"} Vehicle
          </button>
        </form>

        <div className="bg-white rounded-xl shadow overflow-auto">
          <table className="w-full">
            <thead className="bg-slate-200">
              <tr>
                <th className="p-2">Plate</th>
                <th>Brand</th>
                <th>Model</th>
                <th>Year</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => (
                <tr key={v.vehicle_id}>
                  <td className="p-2">{v.platenumber}</td>
                  <td>{v.brand}</td>
                  <td>{v.model}</td>
                  <td>{v.year}</td>
                  <td>{v.vehicletype}</td>
                  <td>{v.purchase_price}</td>
                  <td>{v.status}</td>
                  <td>
                    <button
                      className="px-2 py-1 bg-yellow-500 text-white rounded mr-1"
                      onClick={() => handleEdit(v)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-2 py-1 bg-red-600 text-white rounded"
                      onClick={() => handleDelete(v.vehicle_id)}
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

export default Vehicles;