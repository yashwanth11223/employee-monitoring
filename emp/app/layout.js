import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Session from "@/components/Session";
import AuthWrapper from "@/components/AuthWrapper";
import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Employee Manager",
  description: "Employee management dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>

        <Session>

          {/* Auth wrapper controls Nav visibility */}
          <AuthWrapper>
            <main className="min-h-screen bg-gray-100">
              {children}
            </main>
          </AuthWrapper>

          <ToastContainer
            position="bottom-center"
            autoClose={3000}
            theme="light"
          />

        </Session>

      </body>
    </html>
  );
}