"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateEmployee() {

  const router = useRouter();

  const [form,setForm] = useState({
    name:"",
    email:"",
    phone:"",
    department:"",
    salary:""
  });

  const handleSubmit = async(e)=>{

    e.preventDefault();

    await fetch("/api/employees",{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(form)
    });

    router.push("/employees");
  };

  return(

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6">

      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-6">
          Add New Employee
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Employee Name"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            type="email"
            placeholder="Employee Email"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>setForm({...form,phone:e.target.value})}
          />

          <input
            type="text"
            placeholder="Department"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>setForm({...form,department:e.target.value})}
          />

          <input
            type="number"
            placeholder="Salary"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e)=>setForm({...form,salary:e.target.value})}
          />

          <button
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition cursor-pointer"
          >
            Create Employee
          </button>

        </form>

      </div>

    </div>
  );
}