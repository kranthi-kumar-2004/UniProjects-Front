import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Explore Projects", path: "/projects" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <nav className="mx-auto max-w-7xl rounded-2xl border border-purple-100 bg-white/95 px-5 py-4 shadow-sm backdrop-blur-md">

        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
              <GraduationCap size={25} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight text-primary">
              Uni<span className="text-accent">Projects</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 lg:flex">

            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition ${
                    isActive
                      ? "text-primary"
                      : "text-gray-600 hover:text-primary"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

          </div>

          {/* Desktop Buttons */}
          <div className="hidden items-center gap-3 lg:flex">

            <Link
              to="/login"
              className="rounded-xl px-5 py-3 text-sm font-bold text-primary transition hover:bg-purple-50"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-md shadow-purple-200 transition hover:bg-primary-light"
            >
              Get Started
            </Link>

          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg p-2 text-primary lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="mt-5 flex flex-col gap-4 border-t border-purple-100 pt-5 lg:hidden">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className="font-semibold text-gray-700 hover:text-primary"
              >
                {link.name}
              </Link>
            ))}

            <div className="flex gap-3 pt-2">

              <Link
                to="/login"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-xl border border-primary py-3 text-center font-bold text-primary"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={() => setMenuOpen(false)}
                className="flex-1 rounded-xl bg-primary py-3 text-center font-bold text-white"
              >
                Get Started
              </Link>

            </div>

          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;