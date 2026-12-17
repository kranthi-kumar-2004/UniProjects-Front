import {
  Users,
  Clock,
  BookOpen,
  ShieldCheck,
  Target,
  Headset,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Experienced Team",
    description: "Practical development experience across multiple technologies.",
  },
  {
    icon: BookOpen,
    title: "Learn While Building",
    description: "Understand the architecture, implementation and workflow.",
  },
  {
    icon: Clock,
    title: "24/7 Support Availability",
    description: "Customer support availability around the clock.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Assistance",
    description: "Development, deployment, documentation and presentation.",
  },
  {
    icon: Target,
    title: "Customized Solutions",
    description: "Projects developed according to your requirements.",
  },
  {
    icon: Headset,
    title: "Technical Guidance",
    description: "Get assistance to understand technologies and project implementation.",
  },
];

function WhyChooseUs() {
  return (
    <section className="bg-white px-5 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <span className="font-bold text-accent">WHY UNIPROJECTS?</span>

          <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
            More Than Just a Project Provider
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-text">
            We focus on helping students understand what they build,
            not simply providing project files.
          </p>

        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div key={feature.title} className="flex gap-5">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-primary">
                  <Icon size={27} />
                </div>

                <div>
                  <h3 className="text-lg font-extrabold text-heading">
                    {feature.title}
                  </h3>

                  <p className="mt-2 leading-7 text-text">
                    {feature.description}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;