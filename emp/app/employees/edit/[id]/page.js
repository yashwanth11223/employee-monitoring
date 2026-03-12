"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function EditEmployee() {

  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [form,setForm] = useState({
    name:"",
    email:"",
    phone:"",
    department:"",
    salary:""
  });

  useEffect(()=>{

    fetch("/api/employees")
    .then(res=>res.json())
    .then(data=>{
      const emp = data.find(e=>e._id === id);
      if(emp) setForm(emp);
    });

  },[id]);

  const updateEmployee = async(e)=>{

    e.preventDefault();

    await fetch(`/api/employees/${id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(form)
    });

    router.push("/employees");
  };

  return(

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-100 via-blue-100 to-purple-100 p-6">

      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-6">
          ✏️ Edit Employee
        </h1>

        <form onSubmit={updateEmployee} className="flex flex-col gap-4">

          <input
            type="text"
            value={form.name}
            placeholder="Employee Name"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e)=>setForm({...form,name:e.target.value})}
          />

          <input
            type="email"
            value={form.email}
            placeholder="Employee Email"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e)=>setForm({...form,email:e.target.value})}
          />

          <input
            type="text"
            value={form.phone}
            placeholder="Phone Number"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e)=>setForm({...form,phone:e.target.value})}
          />

          <input
            type="text"
            value={form.department}
            placeholder="Department"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e)=>setForm({...form,department:e.target.value})}
          />

          <input
            type="number"
            value={form.salary}
            placeholder="Salary"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
            onChange={(e)=>setForm({...form,salary:e.target.value})}
          />

          <button
            className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 transition cursor-pointer"
          >
            Update Employee
          </button>

        </form>

      </div>

    </div>
  );
}