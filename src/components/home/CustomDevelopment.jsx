import {
  Lightbulb,
  MessageSquare,
  Code2,
  Rocket,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function CustomDevelopment() {
  return (
    <section className="px-5 py-20">

      <div className="mx-auto max-w-7xl overflow-hidden rounded-[35px] bg-primary">

        <div className="grid items-center gap-10 px-8 py-16 md:px-16 lg:grid-cols-2">

          <div className="text-white">

            <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
              HAVE YOUR OWN IDEA?
            </span>

            <h2 className="mt-7 text-3xl font-extrabold leading-tight md:text-5xl">
              Your Idea Deserves to Become Reality.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-purple-100">
              Tell us your project idea and requirements. Our development
              team will work with you to build a solution that matches
              your academic goals.
            </p>

            <Link
              to="/custom-project"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-primary transition hover:bg-purple-50"
            >
              Start Your Project
              <ArrowRight size={19} />
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-5">

            {[
              { icon: Lightbulb, title: "Share Your Idea" },
              { icon: MessageSquare, title: "Discuss Requirements" },
              { icon: Code2, title: "Development" },
              { icon: Rocket, title: "Project Delivery" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/20 bg-white/10 p-7 text-white backdrop-blur transition hover:bg-white/20"
                >
                  <Icon size={35} />
                  <h3 className="mt-5 font-bold">{item.title}</h3>
                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}

export default CustomDevelopment;