# Employee Monitoring System

## 📌 Project Overview

The **Employee Monitoring System** is a web application designed to track and manage employee activities. It helps organizations monitor employee performance, attendance, and productivity through an easy-to-use dashboard.

## 🚀 Features

* Employee activity tracking
* User authentication (login/register)
* Dashboard for monitoring employees
* Real-time data display
* Responsive web interface

## 🛠 Technologies Used

* Next.js
* React.js
* Node.js
* JavaScript
* CSS / Tailwind CSS

## 📂 Project Structure
```
emp
│
├── .next                     # Next.js build output (auto generated)
├── node_modules              # Installed npm packages
├── public                    # Static files (images, icons, etc.)
│
├── app                       # Main application folder (Next.js App Router)
│   │
│   ├── layout.js             # Global layout for the app
│   ├── page.js               # Home page
│   ├── globals.css           # Global styles
│   ├── favicon.ico           # Website icon
│   │
│   ├── about
│   │   └── page.js           # About page
│   │
│   ├── login
│   │   └── page.js           # User login page
│   │
│   ├── register
│   │   └── page.js           # User registration page
│   │
│   ├── forgot-password
│   │   └── page.js           # Forgot password page
│   │
│   ├── reset-password
│   │   └── page.js           # Reset password page
│   │
│   ├── dashboard
│   │   └── page.js           # Dashboard after login
│   │
│   ├── profile
│   │   └── page.js           # User profile page
│   │
│   ├── employees             # Employee management pages
│   │   ├── page.js           # Employee list
│   │   ├── create            # Create employee page
│   │   └── edit
│   │       └── [id]
│   │           └── page.js   # Edit employee page (dynamic route)
│   │
│   ├── blogs
│   │   └── page.js           # Blog list page
│   │
│   └── blogpost
│       └── [slugs]
│           └── page.js       # Dynamic blog post page
│
│
├── app/api                   # Backend API routes
│   │
│   ├── auth
│   │   └── [...nextauth]
│   │       └── route.js      # NextAuth authentication
│   │
│   ├── register
│   │   └── route.js          # User registration API
│   │
│   ├── forgot-password
│   │   └── route.js          # Forgot password API
│   │
│   ├── reset-password
│   │   └── route.js          # Reset password API
│   │
│   └── employees             # Employee APIs
│       ├── route.js          # Get / create employees
│       └── [id]
│           └── route.js      # Update / delete employee
│
│
├── components                # Reusable UI components
│   ├── AuthWrapper.js
│   ├── Nav.js
│   ├── Session.js
│   └── Sign.js
│
│
├── lib                       # Utility functions
│   ├── mongodb.js            # MongoDB connection
│   └── sendEmail.js          # Email sending service
│
│
├── models                    # Database models (Mongoose schemas)
│   ├── Employee.js
│   └── User.js
│
│
├── middleware.js             # Route protection / authentication middleware
├── next.config.mjs           # Next.js configuration
├── jsconfig.json             # JavaScript configuration
├── .env.local                # Environment variables (MongoDB, secrets)
├── .gitignore                # Files ignored by Git
├── package.json              # Project dependencies and scripts
├── package-lock.json         # Dependency lock file
└── LICENSE                   # Project license


```

## ⚙️ Installation

1. Clone the repository
```
git clone https://github.com/yashwanth11223/employee-monitoring.git
```
2. Navigate to project folder
```
cd employee-monitoring
```
3. Install dependencies
```
npm install
```
4. Run the development server
```
npm run dev
```
5. Open browser
```
http://localhost:3000
```
## 👨‍💻 Author

**Yashwanth**

## 📄 License

This project is for educational purposes.
