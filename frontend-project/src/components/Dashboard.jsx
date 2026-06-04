import { useEffect, useState } from "react";
import {
  Users,
  Car,
  CalendarDays,
  ClipboardList
} from "lucide-react";

import api from "./api";
import Navbar from "./Navbar";

function Dashboard() {
  const [summary, setSummary] = useState({
    customers: 0,
    vehicles: 0,
    reservations: 0,
    rentals: 0
  });

  useEffect(() => {
    loadSummary();
  }, []);

  const loadSummary = async () => {
    try {
      const res = await api.get("/reports/summary");
      setSummary(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex bg-slate-100 min-h-screen">

      <Navbar />

      <div className="ml-64 flex-1 p-6">

        {/* HEADER */}

        <div className="bg-white rounded-xl shadow p-6 mb-6">

          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="text-gray-500">
            Welcome to Vehicle Reservation System
          </p>

        </div>

        {/* CARDS */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between items-center">

              <div>
                <h3 className="text-gray-500">
                  Customers
                </h3>

                <p className="text-4xl font-bold mt-2">
                  {summary.customers}
                </p>
              </div>

              <Users
                size={40}
                className="text-blue-600"
              />

            </div>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between items-center">

              <div>
                <h3 className="text-gray-500">
                  Vehicles
                </h3>

                <p className="text-4xl font-bold mt-2">
                  {summary.vehicles}
                </p>
              </div>

              <Car
                size={40}
                className="text-green-600"
              />

            </div>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between items-center">

              <div>
                <h3 className="text-gray-500">
                  Reservations
                </h3>

                <p className="text-4xl font-bold mt-2">
                  {summary.reservations}
                </p>
              </div>

              <CalendarDays
                size={40}
                className="text-yellow-500"
              />

            </div>

          </div>

          <div className="bg-white rounded-xl shadow p-6">

            <div className="flex justify-between items-center">

              <div>
                <h3 className="text-gray-500">
                  Rentals
                </h3>

                <p className="text-4xl font-bold mt-2">
                  {summary.rentals}
                </p>
              </div>

              <ClipboardList
                size={40}
                className="text-purple-600"
              />

            </div>

          </div>

        </div>

        {/* QUICK ACTIONS */}

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-xl font-bold mb-4">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-4 gap-4">

            <a
              href="/vehicles"
              className="bg-blue-600 text-white p-4 rounded-lg text-center"
            >
              Manage Vehicles
            </a>

            <a
              href="/reservations"
              className="bg-green-600 text-white p-4 rounded-lg text-center"
            >
              Reservations
            </a>

            <a
              href="/rentals"
              className="bg-purple-600 text-white p-4 rounded-lg text-center"
            >
              Rentals
            </a>

            <a
              href="/reports"
              className="bg-orange-600 text-white p-4 rounded-lg text-center"
            >
              Reports
            </a>

          </div>

        </div>

        {/* RECENT SECTION */}

        <div className="bg-white rounded-xl shadow mt-8 p-6">

          <h2 className="text-xl font-bold mb-4">
            System Overview
          </h2>

          <p className="text-gray-600">
            Manage vehicles, reservations, rentals,
            customers and reports from one centralized
            dashboard.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;