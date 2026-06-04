import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import api from "./api";

function CreateAccount() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "Staff",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const submit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post("/register", form);

      setMessage("Account created successfully");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setMessage(
        err.response?.data?.message ||
          "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center items-center p-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8">

        <div className="flex justify-center mb-4">
          <UserPlus size={50} />
        </div>

        <h2 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Vehicle Reservation System
        </p>

        {message && (
          <div className="mb-4 bg-blue-100 text-blue-700 p-3 rounded">
            {message}
          </div>
        )}

        <form onSubmit={submit} className="space-y-4">

          <div>
            <label className="block mb-1 font-medium">
              Username
            </label>

            <input
              type="text"
              required
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.username}
              onChange={(e) =>
                setForm({
                  ...form,
                  username: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Password
            </label>

            <input
              type="password"
              required
              className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">
              Role
            </label>

            <select
              className="w-full border rounded-lg p-3"
              value={form.role}
              onChange={(e) =>
                setForm({
                  ...form,
                  role: e.target.value,
                })
              }
            >
              <option value="Staff">
                Staff
              </option>
              <option value="Admin">
                Admin
              </option>
            </select>
          </div>

          <button
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg font-semibold"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <div className="mt-6 text-center">

          <span className="text-gray-600">
            Already have an account?
          </span>

          <Link
            to="/login"
            className="ml-2 text-blue-600 font-semibold"
          >
            Login
          </Link>

        </div>

      </div>

    </div>
  );
}

export default CreateAccount;