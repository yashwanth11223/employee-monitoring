import React from 'react'

const page = () => {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 pt-24 px-6">

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow p-10">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          About This Application
        </h1>

        <p className="text-gray-600 leading-relaxed mb-6">
          The Employee Management System is a modern web application designed
          to simplify the management of employee information. It provides
          administrators with a secure and efficient way to organize employee
          data, track departments, and maintain company records.
        </p>

        <p className="text-gray-600 leading-relaxed mb-6">
          Each user has their own private workspace where they can create,
          update, and manage employee records without affecting other users.
          Authentication and authorization ensure that all employee data
          remains secure and accessible only to the appropriate account.
        </p>

        <p className="text-gray-600 leading-relaxed">
          This project demonstrates the use of modern technologies such as
          Next.js, Tailwind CSS, MongoDB, and NextAuth to build a scalable,
          responsive, and secure full-stack web application.
        </p>

      </div>

    </div>
  )
}

export default page
