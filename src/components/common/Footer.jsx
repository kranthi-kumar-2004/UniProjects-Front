import { Link } from "react-router-dom";
import { GraduationCap, GitBranch, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#241735] px-5 pb-8 pt-16 text-white">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2">
              <GraduationCap size={35} className="text-purple-300" />
              <span className="text-2xl font-extrabold">
                UniProjects
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Don't just get a project. Understand how it works.
              Build your future with UniProjects.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-5 text-sm font-semibold">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 transition hover:text-white"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 transition hover:text-white"
              >
                LinkedIn
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-gray-400 transition hover:text-white"
              >
                <GitBranch size={20} />
              </a>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-6 font-extrabold">Explore</h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link to="/projects" className="hover:text-white">
                All Projects
              </Link>

              <Link to="/categories/Artificial%20Intelligence" className="hover:text-white">
                AI Projects
              </Link>

              <Link to="/categories/Web%20Development" className="hover:text-white">
                Web Development
              </Link>

              <Link to="/custom-project" className="hover:text-white">
                Custom Projects
              </Link>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-6 font-extrabold">Company</h3>

            <div className="flex flex-col gap-4 text-sm text-gray-400">
              <Link to="/about" className="hover:text-white">
                About Us
              </Link>

              <Link to="/services" className="hover:text-white">
                Our Services
              </Link>

              <Link to="/contact" className="hover:text-white">
                Contact
              </Link>

              <Link to="/login" className="hover:text-white">
                Login
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 font-extrabold">Get In Touch</h3>

            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Mail size={19} />
              <a href="mailto:support@uniprojects.in" className="hover:text-white">
                support@uniprojects.in
              </a>
            </div>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Have a project idea? Let's build something together.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-sm text-gray-400 md:flex-row">
          <p>
            © {new Date().getFullYear()} UniProjects. All rights reserved.
          </p>

          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;