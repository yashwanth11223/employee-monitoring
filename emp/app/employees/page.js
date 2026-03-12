"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Employees() {

  const [employees, setEmployees] = useState([]);

  const fetchEmployees = async () => {

  try {

    const res = await fetch("/api/employees");

    if (!res.ok) {
      console.error("API error:", res.status);
      return;
    }

    const data = await res.json();

    setEmployees(data);

  } catch (error) {

    console.error("Fetch failed:", error);

  }

};

  useEffect(() => {
    fetchEmployees();
  }, []);

  const deleteEmployee = async (id) => {

    const confirmDelete = confirm("Are you sure you want to permanently delete this employee?");

    if (!confirmDelete) return;

    const res = await fetch(`/api/employees/${id}`, {
      method: "DELETE"
    });

    if (res.ok) {

      setEmployees((prev) =>
        prev.filter((emp) => emp._id !== id)
      );

    } else {
      alert("Delete failed");
    }

  };

  return (

   <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 pt-24 px-10">

      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-xl p-6">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold text-gray-700">
            👨‍💼 Employee Dashboard
          </h1>

          <Link
            href="/employees/create"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer shadow"
          >
            + Add Employee
          </Link>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gray-200 text-gray-700">
                <th className="p-3 text-left">Name</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Phone</th>
                <th className="p-3 text-left">Department</th>
                <th className="p-3 text-left">Salary</th>
                <th className="p-3 text-left">Actions</th>
              </tr>
            </thead>

            <tbody>

              {employees.map(emp => (

                <tr
                  key={emp._id}
                  className="border-b hover:bg-gray-50 transition"
                >

                  <td className="p-3 font-medium">{emp.name}</td>
                  <td className="p-3">{emp.email}</td>
                  <td className="p-3">{emp.phone}</td>
                  <td className="p-3">{emp.department}</td>
                  <td className="p-3">${emp.salary}</td>

                  <td className="p-3 flex gap-2">

                    <Link
                      href={`/employees/edit/${emp._id}`}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 cursor-pointer"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteEmployee(emp._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}