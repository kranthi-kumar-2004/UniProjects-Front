import {
  Search,
  ShoppingCart,
  Code2,
  Download,
  GraduationCap,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore",
    description: "Browse ready-made projects or share your own idea.",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Choose",
    description: "Select a project and discuss your requirements.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Develop",
    description: "Our team develops and prepares your project.",
  },
  {
    number: "04",
    icon: Download,
    title: "Receive",
    description: "Get project files, documentation and PPT.",
  },
  {
    number: "05",
    icon: GraduationCap,
    title: "Understand",
    description: "Join a live session to understand your project.",
  },
];

function HowItWorks() {
  return (
    <section className="px-5 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">

          <span className="font-bold text-accent">SIMPLE PROCESS</span>

          <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
            How UniProjects Works
          </h2>

        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative text-center">

                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-purple-100 text-primary">
                  <Icon size={35} />
                </div>

                <span className="mt-5 block text-sm font-extrabold text-accent">
                  STEP {step.number}
                </span>

                <h3 className="mt-2 text-xl font-extrabold text-heading">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-text">
                  {step.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;