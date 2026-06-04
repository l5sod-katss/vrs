import { useEffect, useState } from "react";
import { Search, Plus } from "lucide-react";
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
    status: "Available",
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = async () => {
    const res = await api.get("/vehicles");
    setVehicles(res.data);
  };

  const submit = async (e) => {
    e.preventDefault();

    await api.post("/vehicles", form);

    setForm({
      platenumber: "",
      brand: "",
      model: "",
      year: "",
      vehicletype: "",
      purchase_price: "",
      status: "Available",
    });

    loadVehicles();
  };

  const filtered = vehicles.filter((v) =>
    v.platenumber.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex">
      <Navbar />

      <div className="ml-64 p-6 flex-1 bg-slate-100 min-h-screen">

        <h1 className="text-3xl font-bold mb-6">
          Vehicles
        </h1>

        <form
          onSubmit={submit}
          className="bg-white p-6 rounded-xl shadow mb-6 grid md:grid-cols-3 gap-4"
        >
          <input
            placeholder="Plate Number"
            className="border p-3 rounded"
            value={form.platenumber}
            onChange={(e) =>
              setForm({ ...form, platenumber: e.target.value })
            }
          />

          <input
            placeholder="Brand"
            className="border p-3 rounded"
            value={form.brand}
            onChange={(e) =>
              setForm({ ...form, brand: e.target.value })
            }
          />

          <input
            placeholder="Model"
            className="border p-3 rounded"
            value={form.model}
            onChange={(e) =>
              setForm({ ...form, model: e.target.value })
            }
          />

          <input
            placeholder="Year"
            className="border p-3 rounded"
            value={form.year}
            onChange={(e) =>
              setForm({ ...form, year: e.target.value })
            }
          />

          <input
            placeholder="Vehicle Type"
            className="border p-3 rounded"
            value={form.vehicletype}
            onChange={(e) =>
              setForm({
                ...form,
                vehicletype: e.target.value,
              })
            }
          />

          <input
            placeholder="Purchase Price"
            className="border p-3 rounded"
            value={form.purchase_price}
            onChange={(e) =>
              setForm({
                ...form,
                purchase_price: e.target.value,
              })
            }
          />

          <button className="bg-blue-600 text-white rounded p-3 flex items-center justify-center gap-2">
            <Plus size={18} />
            Add Vehicle
          </button>
        </form>

        <div className="bg-white p-4 rounded-xl shadow mb-4 flex items-center gap-2">
          <Search size={18} />
          <input
            placeholder="Search vehicle..."
            className="outline-none w-full"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="bg-white rounded-xl shadow overflow-auto">

          <table className="w-full">

            <thead className="bg-slate-200">
              <tr>
                <th className="p-3">Plate</th>
                <th>Brand</th>
                <th>Model</th>
                <th>Year</th>
                <th>Type</th>
                <th>Price</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((v) => (
                <tr key={v.vehicle_id}>
                  <td className="p-3">{v.platenumber}</td>
                  <td>{v.brand}</td>
                  <td>{v.model}</td>
                  <td>{v.year}</td>
                  <td>{v.vehicletype}</td>
                  <td>{v.purchase_price}</td>
                  <td>{v.status}</td>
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