import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "./api";

function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    const logout = async () => {
      await api.post("/logout");

      localStorage.removeItem("user");

      navigate("/");
    };

    logout();
  }, [navigate]);

  return <p className="p-6">Logging out...</p>;
}

export default Logout;