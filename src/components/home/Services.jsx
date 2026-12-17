import {
  Code2,
  Cloud,
  FileText,
  Presentation,
  Video,
  Headphones,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Project Development",
    description: "Complete working projects developed using modern technologies.",
  },
  {
    icon: Cloud,
    title: "Project Deployment",
    description: "Deploy your projects and make them accessible online.",
  },
  {
    icon: FileText,
    title: "Documentation",
    description: "Complete project reports and technical documentation.",
  },
  {
    icon: Presentation,
    title: "Project Presentation",
    description: "Well-organized presentations for your academic reviews.",
  },
  {
    icon: Video,
    title: "Live Explanation",
    description: "Interactive sessions explaining the project architecture and workflow.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Get technical assistance whenever you need project guidance.",
  },
];

function Services() {
  return (
    <section className="bg-white px-5 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <span className="font-bold text-accent">OUR SERVICES</span>

          <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
            Everything You Need in One Place
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-text">
            We provide complete project assistance from development to explanation.
          </p>

        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-purple-100 bg-background p-8 transition hover:-translate-y-2 hover:bg-white hover:shadow-xl"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary">
                  <Icon size={29} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-heading">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-text">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Services;