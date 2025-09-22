import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-blue-900 via-purple-800 to-black text-white">
      {/* Background Blur Image */}
      <div
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526256262350-7da7584cf5eb')] bg-cover bg-center"
        style={{ filter: "blur(10px) brightness(0.4)" }}
      ></div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-10 py-6 bg-black/40 backdrop-blur-md shadow-lg">
        <h1 className="text-2xl font-extrabold tracking-wide">🏥 Hospital Portal</h1>
        <nav className="flex gap-6 text-lg font-medium">
          <a href="#home" className="hover:text-blue-400 transition">Home</a>
          <a href="#community" className="hover:text-blue-400 transition">Community</a>
          <a href="#gallery" className="hover:text-blue-400 transition">Gallery</a>
          <a href="#contacts" className="hover:text-blue-400 transition">Contacts</a>
          <a href="#about" className="hover:text-blue-400 transition">About</a>
          <Link to="/signup" className="hover:text-green-400 transition">Sign Up</Link>
          <Link to="/login" className="hover:text-blue-400 transition">Sign In</Link>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to <span className="text-blue-400">Hospital Portal</span>
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mb-10 text-gray-200">
          A modern solution to manage patients, equipment, and reports in one powerful dashboard.
        </p>

        <div className="flex gap-6">
          <Link
            to="/login"
            className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-lg transition"
          >
            Get Started
          </Link>
          <a
            href="#about"
            className="px-8 py-3 bg-gray-700 hover:bg-gray-800 rounded-xl font-semibold text-lg transition"
          >
            Learn More
          </a>
        </div>
      </main>

      {/* 4 Glass Boxes Section */}
      <section className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-10 pb-12">
        {/* MDI */}
        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-center shadow-lg transform transition duration-300 hover:scale-105 hover:bg-white/20">
          <h3 className="text-2xl font-bold mb-2 transition-all hover:text-blue-300">
            MDI
          </h3>
          <p className="text-gray-300 text-sm">Muslim Development Ideology</p>
        </div>

        {/* TALIM */}
        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-center shadow-lg transform transition duration-300 hover:scale-105 hover:bg-white/20">
          <h3 className="text-2xl font-bold mb-2 transition-all hover:text-blue-300">
            TALIM
          </h3>
          <p className="text-gray-300 text-sm">Study helpline</p>
        </div>

        {/* Khidmat → Link to /khidmat */}
        <Link
          to="/khidmat"
          className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-center shadow-lg transform transition duration-300 hover:scale-105 hover:bg-white/20"
        >
          <h3 className="text-2xl font-bold mb-2 transition-all hover:text-blue-300">
            Khidmat
          </h3>
          <p className="text-gray-300 text-sm">Medical Equipment's</p>
        </Link>

        {/* AIC */}
        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-lg border border-white/20 text-center shadow-lg transform transition duration-300 hover:scale-105 hover:bg-white/20">
          <h3 className="text-2xl font-bold mb-2 transition-all hover:text-blue-300">
            AIC
          </h3>
          <p className="text-gray-300 text-sm">Anjuman Islamia Committee</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 bg-black/30 backdrop-blur-md text-gray-400 text-sm">
        © {new Date().getFullYear()} Hospital Portal. All rights reserved.
      </footer>
    </div>
  );
}
