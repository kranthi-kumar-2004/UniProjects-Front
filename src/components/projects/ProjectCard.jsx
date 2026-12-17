import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  Clock,
  Code2,
  Star,
} from "lucide-react";

function ProjectCard({ project }) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-purple-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* Project Thumbnail */}

      <div
        className={`relative flex h-48 items-center justify-center bg-gradient-to-br ${project.color}`}
      >

        <span className="text-7xl transition duration-300 group-hover:scale-110">
          {project.image}
        </span>

        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-primary">
          {project.category}
        </span>

        <span className="absolute right-4 top-4 rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
          {project.status}
        </span>

      </div>

      {/* Content */}

      <div className="p-6">

        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock size={14} />
          {project.duration}

          <span className="mx-1">•</span>

          {project.level}
        </div>

        <h3 className="mt-4 text-xl font-extrabold text-heading transition group-hover:text-primary">
          {project.title}
        </h3>

        <p className="mt-3 line-clamp-2 text-sm leading-7 text-text">
          {project.description}
        </p>

        {/* Technologies */}

        <div className="mt-5 flex flex-wrap gap-2">

          {project.technologies.slice(0, 3).map((tech) => (

            <span
              key={tech}
              className="rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-primary"
            >
              {tech}
            </span>

          ))}

          {project.technologies.length > 3 && (
            <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
              +{project.technologies.length - 3}
            </span>
          )}

        </div>

        {/* Footer */}

        <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">

          <div>
            <p className="text-xs text-text">Starting from</p>

            <p className="text-2xl font-extrabold text-primary">
              ₹{project.price.toLocaleString("en-IN")}
            </p>
          </div>

          <Link
            to={`/projects/${project.id}`}
            className="flex items-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary-light"
          >
            View Details

            <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>

    </div>
  );
}

export default ProjectCard;