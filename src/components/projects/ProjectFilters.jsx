import { Filter, X } from "lucide-react";

import { categories, projects } from "../../data/projects";

function ProjectFilters({
  category,
  setCategory,
  technology,
  setTechnology,
  maxPrice,
  setMaxPrice,
  sort,
  setSort,
  resetFilters,
}) {

  const technologies = [
    ...new Set(
      projects.flatMap((project) => project.technologies)
    ),
  ].sort();

  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5">

      <div className="mb-6 flex items-center justify-between">

        <h3 className="flex items-center gap-2 font-extrabold text-heading">
          <Filter size={19} className="text-primary" />
          Filters
        </h3>

        <button
          onClick={resetFilters}
          className="text-sm font-semibold text-primary hover:text-accent"
        >
          Reset
        </button>

      </div>

      {/* Category */}

      <div className="mb-7">

        <label className="mb-3 block text-sm font-bold text-heading">
          Category
        </label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-primary"
        >

          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

      </div>

      {/* Technology */}

      <div className="mb-7">

        <label className="mb-3 block text-sm font-bold text-heading">
          Technology
        </label>

        <select
          value={technology}
          onChange={(e) => setTechnology(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-primary"
        >

          <option value="">All Technologies</option>

          {technologies.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}

        </select>

      </div>

      {/* Price */}

      <div className="mb-7">

        <div className="mb-3 flex justify-between">

          <label className="text-sm font-bold text-heading">
            Maximum Price
          </label>

          <span className="text-sm font-bold text-primary">
            ₹{Number(maxPrice).toLocaleString("en-IN")}
          </span>

        </div>

        <input
          type="range"
          min="1000"
          max="5000"
          step="500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-purple-700"
        />

        <div className="mt-2 flex justify-between text-xs text-text">
          <span>₹1,000</span>
          <span>₹5,000</span>
        </div>

      </div>

      {/* Sort */}

      <div>

        <label className="mb-3 block text-sm font-bold text-heading">
          Sort By
        </label>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm outline-none focus:border-primary"
        >

          <option value="latest">Latest</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>

        </select>

      </div>

    </div>
  );
}

export default ProjectFilters;