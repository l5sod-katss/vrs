import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  CalendarDays,
  ClipboardList,
  BarChart3,
  LogOut,
  Home
} from "lucide-react";

function Navbar() {
  const location = useLocation();

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />
    },
    {
      name: "Home",
      path: "/home",
      icon: <Home size={20} />
    },
    {
      name: "Vehicles",
      path: "/vehicles",
      icon: <Car size={20} />
    },
    {
      name: "Reservations",
      path: "/reservations",
      icon: <CalendarDays size={20} />
    },
    {
      name: "Rentals",
      path: "/rentals",
      icon: <ClipboardList size={20} />
    },
    {
      name: "Reports",
      path: "/reports",
      icon: <BarChart3 size={20} />
    }
  ];

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen fixed">

      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">
          🚗 VRS
        </h1>

        <p className="text-slate-400 text-sm">
          Vehicle Rental System
        </p>
      </div>

      <div className="mt-4">

        {menus.map((menu) => (
          <Link
            key={menu.path}
            to={menu.path}
            className={`flex items-center gap-3 px-6 py-4 transition
            ${
              location.pathname === menu.path
                ? "bg-blue-600"
                : "hover:bg-slate-800"
            }`}
          >
            {menu.icon}
            {menu.name}
          </Link>
        ))}

      </div>

      <div className="absolute bottom-0 w-full p-4">
        <Link
          to="/logout"
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 p-3 rounded-lg"
        >
          <LogOut size={18} />
          Logout
        </Link>
      </div>

    </div>
  );
}

export default Navbar;