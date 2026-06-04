import { Link } from "react-router-dom";
import {
  Car,
  CalendarCheck,
  ClipboardList,
  BarChart3,
  ArrowRight,
  ShieldCheck,
  Clock3,
  Users
} from "lucide-react";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO SECTION */}

      <section className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 text-white">

        <div className="max-w-7xl mx-auto px-6 py-24">

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            <div>

              <span className="bg-white/20 px-4 py-2 rounded-full text-sm">
                Vehicle Reservation & Rental System
              </span>

              <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
                Smart Vehicle Management Platform
              </h1>

              <p className="mt-6 text-lg text-slate-200">
                Manage vehicles, reservations, rentals,
                customers and reports through one
                centralized modern dashboard.
              </p>

              <div className="mt-8 flex gap-4 flex-wrap">

                <Link
                  to="/dashboard"
                  className="bg-white text-blue-700 px-6 py-3 rounded-xl font-semibold flex items-center gap-2"
                >
                  Open Dashboard
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/vehicles"
                  className="border border-white px-6 py-3 rounded-xl"
                >
                  Browse Vehicles
                </Link>

              </div>

            </div>

            <div className="hidden lg:flex justify-center">

              <div className="bg-white/10 backdrop-blur-lg p-10 rounded-3xl">

                <Car size={180} />

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}

      <section className="max-w-7xl mx-auto px-6 py-16">

        <div className="text-center mb-12">

          <h2 className="text-4xl font-bold">
            System Features
          </h2>

          <p className="text-gray-500 mt-3">
            Everything needed to manage your fleet.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white shadow-lg rounded-2xl p-6">

            <Car className="text-blue-600" size={40} />

            <h3 className="font-bold text-xl mt-4">
              Vehicle Management
            </h3>

            <p className="text-gray-500 mt-2">
              Register and manage all vehicles.
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">

            <CalendarCheck
              className="text-green-600"
              size={40}
            />

            <h3 className="font-bold text-xl mt-4">
              Reservations
            </h3>

            <p className="text-gray-500 mt-2">
              Track reservations efficiently.
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">

            <ClipboardList
              className="text-purple-600"
              size={40}
            />

            <h3 className="font-bold text-xl mt-4">
              Rentals
            </h3>

            <p className="text-gray-500 mt-2">
              Manage active and completed rentals.
            </p>

          </div>

          <div className="bg-white shadow-lg rounded-2xl p-6">

            <BarChart3
              className="text-orange-500"
              size={40}
            />

            <h3 className="font-bold text-xl mt-4">
              Reports
            </h3>

            <p className="text-gray-500 mt-2">
              Generate business insights instantly.
            </p>

          </div>

        </div>

      </section>

      {/* BENEFITS */}

      <section className="bg-white py-16">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            <div className="text-center">

              <ShieldCheck
                size={50}
                className="mx-auto text-green-600"
              />

              <h3 className="font-bold text-xl mt-4">
                Secure
              </h3>

              <p className="text-gray-500 mt-2">
                Protected user authentication and
                session management.
              </p>

            </div>

            <div className="text-center">

              <Clock3
                size={50}
                className="mx-auto text-blue-600"
              />

              <h3 className="font-bold text-xl mt-4">
                Fast
              </h3>

              <p className="text-gray-500 mt-2">
                Manage records in real-time with
                modern APIs.
              </p>

            </div>

            <div className="text-center">

              <Users
                size={50}
                className="mx-auto text-purple-600"
              />

              <h3 className="font-bold text-xl mt-4">
                Collaborative
              </h3>

              <p className="text-gray-500 mt-2">
                Support multiple users and roles.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}

      <footer className="bg-slate-900 text-white py-8">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <h3 className="font-bold text-xl">
            Vehicle Reservation System
          </h3>

          <p className="text-slate-400 mt-2">
            © 2026 All Rights Reserved
          </p>

        </div>

      </footer>

    </div>
  );
}

export default Home;