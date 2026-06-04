import { useEffect,useState } from "react";
import api from "./api";

export default function Reports(){

 const [summary,setSummary]=useState({});

 useEffect(()=>{
   loadSummary();
 },[]);

 const loadSummary=async()=>{
   const res=await api.get("/reports/summary");
   setSummary(res.data);
 };

 return(
  <div className="p-6">

   <div className="grid md:grid-cols-4 gap-6">

    <div className="bg-white p-6 rounded-xl shadow">
      <h3>Total Customers</h3>
      <p className="text-3xl font-bold">
        {summary.customers}
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3>Total Vehicles</h3>
      <p className="text-3xl font-bold">
        {summary.vehicles}
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3>Reservations</h3>
      <p className="text-3xl font-bold">
        {summary.reservations}
      </p>
    </div>

    <div className="bg-white p-6 rounded-xl shadow">
      <h3>Rentals</h3>
      <p className="text-3xl font-bold">
        {summary.rentals}
      </p>
    </div>

   </div>

  </div>
 );
}