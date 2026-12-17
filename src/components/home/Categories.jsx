import {
  BrainCircuit,
  Code2,
  Globe,
  Database,
  Smartphone,
  ShieldCheck,
  Cpu,
  Cloud,
} from "lucide-react";

import { Link } from "react-router-dom";

const categories = [
  { name: "Artificial Intelligence", icon: BrainCircuit, color: "bg-purple-100 text-purple-600" },
  { name: "Web Development", icon: Globe, color: "bg-blue-100 text-blue-600" },
  { name: "Java Projects", icon: Code2, color: "bg-orange-100 text-orange-600" },
  { name: "Python Projects", icon: Code2, color: "bg-yellow-100 text-yellow-700" },
  { name: "Data Science", icon: Database, color: "bg-green-100 text-green-600" },
  { name: "Mobile Applications", icon: Smartphone, color: "bg-pink-100 text-pink-600" },
  { name: "Cyber Security", icon: ShieldCheck, color: "bg-red-100 text-red-600" },
  { name: "Cloud Computing", icon: Cloud, color: "bg-indigo-100 text-indigo-600" },
];

function Categories() {
  return (
    <section className="bg-white px-5 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">

          <span className="font-bold text-accent">EXPLORE CATEGORIES</span>

          <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
            Find Projects That Match Your Interest
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-text">
            Explore projects across different technologies and domains.
          </p>

        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                to={`/categories/${encodeURIComponent(category.name)}`}
                className="group rounded-2xl border border-purple-100 bg-background p-6 transition duration-300 hover:-translate-y-2 hover:border-purple-300 hover:bg-white hover:shadow-xl"
              >

                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${category.color}`}>
                  <Icon size={28} />
                </div>

                <h3 className="font-bold text-heading transition group-hover:text-primary">
                  {category.name}
                </h3>

                <p className="mt-2 text-sm text-text">
                  Explore projects →
                </p>

              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Categories;