"use client"

import { useSession } from "next-auth/react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Home() {

  const { data: session } = useSession()

  const [employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState(0)

  useEffect(() => {

    const fetchEmployees = async () => {

      try {

        const res = await fetch("/api/employees")

        if (!res.ok) return

        const data = await res.json()

        setEmployees(data)

        const uniqueDepartments = new Set(
          data.map(emp => emp.department).filter(Boolean)
        )

        setDepartments(uniqueDepartments.size)

      } catch (error) {
        console.error(error)
      }

    }

    fetchEmployees()

  }, [])

  return (

   <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 pt-24 px-6">

      <div className="max-w-7xl mx-auto">

        {/* Header Banner */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-2xl shadow-lg mb-10">

          <h1 className="text-3xl font-bold">
            Welcome back, {session?.user?.name || "User"} 👋
          </h1>

          <p className="mt-2 text-white/90">
            Manage your employees, update records, and stay organized with your dashboard.
          </p>

        </div>


        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500 text-sm">Total Employees</h3>
            <p className="text-3xl font-bold mt-2">{employees.length}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500 text-sm">Departments</h3>
            <p className="text-3xl font-bold mt-2">{departments}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="text-gray-500 text-sm">Your Account</h3>
            <p className="text-lg mt-2">{session?.user?.email}</p>
          </div>

        </div>


        {/* Quick Actions */}
        <div className="mb-10">

          <h2 className="text-xl font-semibold mb-4">
            Quick Actions
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            <Link
              href="/employees"
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold mb-2">
                View Employees
              </h3>
              <p className="text-gray-600">
                See the full employee list and manage records.
              </p>
            </Link>

            <Link
              href="/employees/create"
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold mb-2">
                Add New Employee
              </h3>
              <p className="text-gray-600">
                Add new employee details quickly.
              </p>
            </Link>

            <Link
              href="/dashboard"
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition hover:-translate-y-1"
            >
              <h3 className="text-lg font-semibold mb-2">
                Analytics
              </h3>
              <p className="text-gray-600">
                Monitor employee stats and activity.
              </p>
            </Link>

          </div>

        </div>


        {/* Info Section */}
        <div className="bg-white p-8 rounded-2xl shadow">

          <h2 className="text-xl font-semibold mb-4">
            About This Dashboard
          </h2>

          <p className="text-gray-600 leading-relaxed">
            This employee management system allows you to securely manage your workforce.
            You can create, update, and organize employee information efficiently.
            Each account has its own private employee database to ensure security
            and data separation.
          </p>

        </div>

      </div>

    </div>

  )
}