import { Link } from "react-router-dom";
import { AlertTriangle, ArrowLeft } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-800 flex items-center justify-center px-4">

      <div className="text-center text-white max-w-lg">

        <div className="flex justify-center mb-6">

          <div className="bg-red-500/20 p-6 rounded-full">
            <AlertTriangle
              size={80}
              className="text-red-400"
            />
          </div>

        </div>

        <h1 className="text-8xl font-bold">
          404
        </h1>

        <h2 className="text-3xl font-semibold mt-4">
          Page Not Found
        </h2>

        <p className="text-slate-300 mt-4">
          The page you are looking for does not exist,
          may have been removed, or is temporarily
          unavailable.
        </p>

        <div className="mt-8">

          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>

        </div>

      </div>

    </div>
  );
}

export default NotFound;