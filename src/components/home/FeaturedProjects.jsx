import {
  ArrowRight,
  Code2,
  Star,
} from "lucide-react";

import { Link } from "react-router-dom";

const projects = [
  {
    id: 1,
    title: "AI Based Disease Prediction",
    category: "Artificial Intelligence",
    description: "A machine learning system for disease prediction using patient data.",
    technologies: ["Python", "ML", "Flask"],
    price: "₹2,999",
    color: "from-purple-200 to-pink-100",
    icon: "🧠",
  },
  {
    id: 2,
    title: "Smart E-Commerce Platform",
    category: "Web Development",
    description: "A complete shopping platform with authentication and payment integration.",
    technologies: ["React", "Spring Boot", "MySQL"],
    price: "₹3,499",
    color: "from-blue-200 to-purple-100",
    icon: "🛒",
  },
  {
    id: 3,
    title: "Student Performance Analysis",
    category: "Data Science",
    description: "Analyze student performance using data analytics and visualization.",
    technologies: ["Python", "Pandas", "ML"],
    price: "₹2,499",
    color: "from-pink-200 to-orange-100",
    icon: "📊",
  },
];

function FeaturedProjects() {
  return (
    <section className="px-5 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">

          <div>
            <span className="font-bold text-accent">FEATURED PROJECTS</span>

            <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
              Explore Our Projects
            </h2>

            <p className="mt-4 text-text">
              Discover projects designed to help you learn and build.
            </p>
          </div>

          <Link
            to="/projects"
            className="flex items-center gap-2 font-bold text-primary hover:text-accent"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>

        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-3xl border border-purple-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >

              <div className={`flex h-52 items-center justify-center bg-gradient-to-br ${project.color}`}>
                <span className="text-7xl">{project.icon}</span>
              </div>

              <div className="p-6">

                <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-primary">
                  {project.category}
                </span>

                <h3 className="mt-5 text-xl font-extrabold text-heading">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-text">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

                <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">

                  <div>
                    <p className="text-xs text-text">Starting from</p>
                    <p className="text-xl font-extrabold text-primary">
                      {project.price}
                    </p>
                  </div>

                  <Link
                    to={`/projects/${project.id}`}
                    className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-light"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturedProjects;