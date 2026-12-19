import {
  ArrowRight,
  Users,
  Clock,
  BookOpen,
  ShieldCheck,
  Target,
  Headset,
  Star,
  Headphones,
  MessageCircle,
  Code2,
  Cloud,
  FileText,
  Presentation,
  Video,
  Gift,
  Wallet,
  Search,
  ShoppingCart,
  Download,
  GraduationCap,
  Lightbulb,
  Rocket,
  BrainCircuit,
  Globe,
  Database,
  Smartphone,
  Sparkles,
  CheckCircle2,
  LogIn,
  UserPlus,
} from "lucide-react";

import { Link } from "react-router-dom";

/* =====================================================
   HOMEPAGE DATA
   Edit homepage content from this section.
===================================================== */

const orbitCards = [
  {
    label: "Development",
    icon: Code2,
    color: "text-orange-500",
    delay: "0s",
  },
  {
    label: "AI Projects",
    icon: BrainCircuit,
    color: "text-purple-600",
    delay: "-5s",
  },
  {
    label: "Documentation",
    icon: FileText,
    color: "text-pink-500",
    delay: "-10s",
  },
  {
    label: "Database",
    icon: Database,
    color: "text-blue-500",
    delay: "-15s",
  },
];

const projects = [
  {
    id: 1,
    title: "AI Based Disease Prediction",
    category: "Artificial Intelligence",
    description:
      "A machine learning system for disease prediction using patient data.",
    technologies: ["Python", "ML", "Flask"],
    price: "₹2,999",
    color: "from-purple-200 to-pink-100",
    icon: "🧠",
  },
  {
    id: 2,
    title: "Smart E-Commerce Platform",
    category: "Web Development",
    description:
      "A complete shopping platform with authentication and payment integration.",
    technologies: ["React", "Spring Boot", "MySQL"],
    price: "₹3,499",
    color: "from-blue-200 to-purple-100",
    icon: "🛒",
  },
  {
    id: 3,
    title: "Student Performance Analysis",
    category: "Data Science",
    description:
      "Analyze student performance using data analytics and visualization.",
    technologies: ["Python", "Pandas", "ML"],
    price: "₹2,499",
    color: "from-pink-200 to-orange-100",
    icon: "📊",
  },
];

const categories = [
  {
    name: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "bg-purple-100 text-purple-600",
  },
  {
    name: "Web Development",
    icon: Globe,
    color: "bg-blue-100 text-blue-600",
  },
  {
    name: "Java Projects",
    icon: Code2,
    color: "bg-orange-100 text-orange-600",
  },
  {
    name: "Python Projects",
    icon: Code2,
    color: "bg-yellow-100 text-yellow-700",
  },
  {
    name: "Data Science",
    icon: Database,
    color: "bg-green-100 text-green-600",
  },
  {
    name: "Mobile Applications",
    icon: Smartphone,
    color: "bg-pink-100 text-pink-600",
  },
  {
    name: "Cyber Security",
    icon: ShieldCheck,
    color: "bg-red-100 text-red-600",
  },
  {
    name: "Cloud Computing",
    icon: Cloud,
    color: "bg-indigo-100 text-indigo-600",
  },
];

const services = [
  {
    icon: Code2,
    title: "Project Development",
    description:
      "Complete working projects developed using modern technologies.",
  },
  {
    icon: Cloud,
    title: "Project Deployment",
    description:
      "Deploy your projects and make them accessible online.",
  },
  {
    icon: FileText,
    title: "Documentation",
    description:
      "Complete project reports and technical documentation.",
  },
  {
    icon: Presentation,
    title: "Project Presentation",
    description:
      "Well-organized presentations for your academic reviews.",
  },
  {
    icon: Video,
    title: "Live Explanation",
    description:
      "Interactive sessions explaining project architecture and workflow.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description:
      "Get technical assistance whenever you need project guidance.",
  },
];

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Explore",
    description:
      "Browse ready-made projects or share your own idea.",
  },
  {
    number: "02",
    icon: ShoppingCart,
    title: "Choose",
    description:
      "Select a project and discuss your requirements.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Develop",
    description:
      "Our team develops and prepares your project.",
  },
  {
    number: "04",
    icon: Download,
    title: "Receive",
    description:
      "Get project files, documentation and PPT.",
  },
  {
    number: "05",
    icon: GraduationCap,
    title: "Understand",
    description:
      "Join a live session to understand your project.",
  },
];

const features = [
  {
    icon: Users,
    title: "Experienced Team",
    description:
      "Practical development experience across multiple technologies.",
  },
  {
    icon: BookOpen,
    title: "Learn While Building",
    description:
      "Understand the architecture, implementation and workflow.",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description:
      "Customer support availability around the clock.",
  },
  {
    icon: ShieldCheck,
    title: "Complete Assistance",
    description:
      "Development, deployment, documentation and presentation.",
  },
  {
    icon: Target,
    title: "Customized Solutions",
    description:
      "Projects developed according to your requirements.",
  },
  {
    icon: Headset,
    title: "Technical Guidance",
    description:
      "Get assistance to understand technologies and implementation.",
  },
];

const testimonials = [
  {
    name: "Rahul Kumar",
    role: "Final Year Student",
    message:
      "The project explanation session helped me understand the technologies and workflow clearly.",
    initials: "RK",
  },
  {
    name: "Priya Sharma",
    role: "Computer Science Student",
    message:
      "I received complete documentation and deployment assistance. The technical guidance was useful.",
    initials: "PS",
  },
  {
    name: "Arjun Reddy",
    role: "Engineering Student",
    message:
      "The team helped me turn my project idea into a working application.",
    initials: "AR",
  },
];

/* =====================================================
   REUSABLE SECTION HEADING
===================================================== */

function SectionHeading({ label, title, description }) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <span className="text-xs font-extrabold tracking-widest text-accent sm:text-sm">
        {label}
      </span>

      <h2 className="mt-3 text-2xl font-extrabold leading-tight text-heading sm:text-3xl md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mx-auto mt-4 text-sm leading-7 text-text sm:text-base sm:leading-8">
          {description}
        </p>
      )}
    </div>
  );
}

/* =====================================================
   MAIN HOMEPAGE
===================================================== */

function Home() {
  return (
    <main className="w-full overflow-hidden">

      {/* =================================================
          1. HERO SECTION
      ================================================= */}

      <section className="relative isolate overflow-hidden px-4 pb-12 pt-6 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-24">

        <div className="pointer-events-none absolute -left-32 top-20 -z-10 h-64 w-64 rounded-full bg-pink-200/40 blur-3xl sm:h-72 sm:w-72" />

        <div className="pointer-events-none absolute -right-32 top-10 -z-10 h-72 w-72 rounded-full bg-purple-200/50 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-16">

          {/* HERO CONTENT CARD */}

          <div className="min-w-0 rounded-3xl border border-purple-100 bg-white p-5 shadow-sm sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none">

            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-purple-200 bg-white px-3 py-2 text-xs font-semibold text-primary sm:px-4 sm:text-sm">
              <Sparkles size={15} className="shrink-0 text-accent" />
              <span>Your academic journey starts here</span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
              Build Your Project.

              <span className="mt-2 block text-primary">
                Understand Every Line.
              </span>
            </h1>

            <p className="mt-5 text-sm leading-7 text-text sm:mt-7 sm:text-lg sm:leading-8">
              From project ideas to deployment, documentation and technical
              guidance, we help you build projects and understand every step.
            </p>

            {/* LOGIN AND REGISTER - MOBILE */}

            <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">

              <Link
                to="/login"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-3 py-3 text-sm font-bold text-primary transition hover:bg-purple-50"
              >
                <LogIn size={17} />
                Login
              </Link>

              <Link
                to="/register"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-sm font-bold text-white transition hover:bg-primary-light"
              >
                <UserPlus size={17} />
                Register
              </Link>

            </div>

            {/* MAIN ACTION BUTTONS */}

            <div className="mt-5 grid grid-cols-1 gap-3 sm:flex sm:flex-row">

              <Link
                to="/projects"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-primary-light sm:text-base"
              >
                Explore Projects
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/custom-project"
                className="flex min-h-12 items-center justify-center rounded-xl border border-purple-200 bg-white px-6 py-3.5 text-sm font-bold text-primary transition hover:bg-purple-50 sm:text-base"
              >
                Build My Idea
              </Link>

            </div>

            {/* TRUST INDICATORS */}

            <div className="mt-6 flex flex-col gap-3 text-xs font-medium text-gray-600 sm:flex-row sm:gap-6 sm:text-sm">

              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-green-500"
                />
                Complete Project Support
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-green-500"
                />
                Live Explanation
              </span>

            </div>

          </div>

          {/* HERO ILLUSTRATION */}

          <div className="relative mx-auto flex h-[280px] w-full max-w-[420px] items-center justify-center sm:h-[430px] sm:max-w-[520px]">

            <div className="absolute h-48 w-48 rounded-full bg-purple-200/50 blur-2xl sm:h-80 sm:w-80" />

            {/* CENTER CARD */}

            <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-3xl border border-white bg-white/95 shadow-2xl shadow-purple-200 sm:h-60 sm:w-60 sm:rounded-[35px]">

              <GraduationCap
                size={48}
                className="text-primary sm:h-[75px] sm:w-[75px]"
              />

              <h3 className="mt-2 text-base font-extrabold text-primary sm:mt-3 sm:text-xl">
                UniProjects
              </h3>

              <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
                Learn. Build. Grow.
              </p>

            </div>

            {/* ORBIT CARDS */}

            <div className="orbit-container">

              {orbitCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.label}
                    className="orbit-card"
                    style={{ animationDelay: card.delay }}
                  >
                    <div className="flex items-center gap-1.5 rounded-xl border border-white bg-white px-2 py-2 shadow-lg sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-4">

                      <Icon
                        size={17}
                        className={`shrink-0 ${card.color}`}
                      />

                      <span className="whitespace-nowrap text-[9px] font-bold text-gray-700 sm:text-sm">
                        {card.label}
                      </span>

                    </div>
                  </div>
                );
              })}

            </div>

          </div>

        </div>

        <style>{`
          .orbit-container {
            --orbit-radius: 105px;

            position: absolute;
            inset: 0;
            z-index: 20;

            display: flex;
            align-items: center;
            justify-content: center;

            pointer-events: none;
          }

          .orbit-card {
            position: absolute;
            animation: circularOrbit 20s linear infinite;
            transform-origin: center;
            will-change: transform;
          }

          @keyframes circularOrbit {
            from {
              transform: rotate(0deg) translateX(var(--orbit-radius)) rotate(0deg);
            }

            to {
              transform: rotate(360deg) translateX(var(--orbit-radius)) rotate(-360deg);
            }
          }

          @media (min-width: 640px) {
            .orbit-container {
              --orbit-radius: 160px;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .orbit-card {
              animation: none;
            }
          }
        `}</style>

      </section>

      {/* =================================================
          2. FEATURED PROJECTS
      ================================================= */}

      <section className="px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-8 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">

            <div>
              <span className="text-xs font-extrabold tracking-widest text-accent sm:text-sm">
                FEATURED PROJECTS
              </span>

              <h2 className="mt-3 text-2xl font-extrabold text-heading sm:text-3xl md:text-4xl">
                Explore Our Projects
              </h2>

              <p className="mt-3 text-sm leading-7 text-text sm:text-base">
                Discover projects designed to help you learn and build.
              </p>
            </div>

            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-accent sm:text-base"
            >
              View All Projects
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

            {projects.map((project) => (
              <div
                key={project.id}
                className="min-w-0 overflow-hidden rounded-2xl border border-purple-100 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl"
              >

                <div
                  className={`flex h-40 items-center justify-center bg-gradient-to-br sm:h-52 ${project.color}`}
                >
                  <span className="text-6xl sm:text-7xl">
                    {project.icon}
                  </span>
                </div>

                <div className="p-5 sm:p-6">

                  <span className="inline-block max-w-full rounded-full bg-purple-50 px-3 py-1 text-xs font-bold text-primary">
                    {project.category}
                  </span>

                  <h3 className="mt-4 break-words text-lg font-extrabold text-heading sm:mt-5 sm:text-xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">

                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600"
                      >
                        {tech}
                      </span>
                    ))}

                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">

                    <div>
                      <p className="text-xs text-text">
                        Starting from
                      </p>

                      <p className="text-xl font-extrabold text-primary">
                        {project.price}
                      </p>
                    </div>

                    <Link
                      to={`/projects/${project.id}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-xs font-bold text-white transition hover:bg-primary-light sm:px-4 sm:text-sm"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* =================================================
          3. CATEGORIES
      ================================================= */}

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            label="EXPLORE CATEGORIES"
            title="Find Projects That Match Your Interest"
            description="Explore projects across different technologies and domains."
          />

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  to={`/categories/${encodeURIComponent(category.name)}`}
                  className="group min-w-0 rounded-2xl border border-purple-100 bg-background p-4 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:shadow-xl sm:p-6"
                >

                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl sm:mb-5 sm:h-14 sm:w-14 sm:rounded-2xl ${category.color}`}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="break-words text-sm font-bold leading-5 text-heading transition group-hover:text-primary sm:text-base">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-xs text-text sm:text-sm">
                    Explore projects →
                  </p>

                </Link>
              );
            })}

          </div>

        </div>
      </section>

      {/* =================================================
          4. SERVICES
      ================================================= */}

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            label="OUR SERVICES"
            title="Everything You Need in One Place"
            description="We provide complete project assistance from development to explanation."
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="min-w-0 rounded-2xl border border-purple-100 bg-background p-5 transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:rounded-3xl sm:p-8"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-primary sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-heading sm:mt-6 sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-text">
                    {service.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =================================================
          5. HOW IT WORKS
      ================================================= */}

      <section className="px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            label="SIMPLE PROCESS"
            title="How UniProjects Works"
            description="A simple journey from choosing your project to understanding how it works."
          />

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="flex flex-col items-center text-center"
                >

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-100 text-primary sm:h-20 sm:w-20 sm:rounded-3xl">
                    <Icon size={31} />
                  </div>

                  <span className="mt-4 text-xs font-extrabold tracking-wider text-accent sm:mt-5 sm:text-sm">
                    STEP {step.number}
                  </span>

                  <h3 className="mt-2 text-lg font-extrabold text-heading sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-2 max-w-xs text-sm leading-7 text-text">
                    {step.description}
                  </p>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =================================================
          6. CUSTOM DEVELOPMENT
      ================================================= */}

      <section className="px-4 py-12 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-primary sm:rounded-[35px]">

          <div className="grid items-center gap-8 px-5 py-10 sm:gap-10 sm:px-10 sm:py-14 lg:grid-cols-2 lg:px-16">

            <div className="min-w-0 text-white">

              <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-xs font-bold sm:text-sm">
                HAVE YOUR OWN IDEA?
              </span>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:mt-7 sm:text-4xl md:text-5xl">
                Your Idea Deserves to Become Reality.
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-purple-100 sm:mt-6 sm:text-base sm:leading-8">
                Tell us your project idea and requirements. Our development
                team will work with you to build a solution that matches
                your academic goals.
              </p>

              <Link
                to="/custom-project"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-primary transition hover:bg-purple-50 sm:mt-8 sm:w-auto sm:text-base"
              >
                Start Your Project
                <ArrowRight size={19} />
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">

              {[
                { icon: Lightbulb, title: "Share Your Idea" },
                { icon: MessageCircle, title: "Discuss Requirements" },
                { icon: Code2, title: "Development" },
                { icon: Rocket, title: "Project Delivery" },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="min-w-0 rounded-2xl border border-white/20 bg-white/10 p-4 text-white backdrop-blur transition hover:bg-white/20 sm:rounded-3xl sm:p-7"
                  >

                    <Icon size={28} />

                    <h3 className="mt-4 break-words text-sm font-bold sm:mt-5 sm:text-base">
                      {item.title}
                    </h3>

                  </div>
                );
              })}

            </div>

          </div>

        </div>
      </section>

      {/* =================================================
          7. REFERRAL REWARDS
      ================================================= */}

      <section className="px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-pink-100 to-purple-200 p-5 sm:gap-10 sm:rounded-[35px] sm:p-10 md:p-14 lg:grid-cols-2">

            <div className="min-w-0">

              <span className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-primary sm:text-sm">
                <Sparkles size={17} />
                REFER & EARN
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-heading sm:text-4xl md:text-5xl">
                Invite Friends. Earn 5% Cashback!
              </h2>

              <p className="mt-5 text-sm leading-7 text-text sm:text-base sm:leading-8">
                Share your referral code with friends. When your referred
                friend successfully purchases a project, you earn 5%
                cashback on their eligible purchase. Your rewards will
                be credited to your UniProjects Rewards account.
              </p>

              <div className="mt-6 space-y-3">

                <div className="flex items-start gap-3 text-sm font-semibold text-heading">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span>Invite friends using your referral code.</span>
                </div>

                <div className="flex items-start gap-3 text-sm font-semibold text-heading">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span>Earn when your friend successfully purchases.</span>
                </div>

                <div className="flex items-start gap-3 text-sm font-semibold text-heading">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span>Track and redeem cashback in Rewards.</span>
                </div>

              </div>

              <Link
                to="/rewards"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition hover:bg-primary-light sm:mt-8 sm:w-auto sm:text-base"
              >
                Explore Rewards
                <ArrowRight size={18} />
              </Link>

            </div>

            {/* CASHBACK GRAPHIC */}

            <div className="flex justify-center py-5 sm:py-8">

              <div className="relative flex h-56 w-56 flex-col items-center justify-center rounded-full bg-white shadow-2xl sm:h-72 sm:w-72">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100 text-primary sm:h-20 sm:w-20 sm:rounded-3xl">
                  <Gift size={35} />
                </div>

                <h3 className="mt-4 text-5xl font-extrabold text-primary sm:mt-5">
                  5%
                </h3>

                <p className="mt-2 text-sm font-bold text-gray-600">
                  Referral Cashback
                </p>

                <div className="absolute -right-2 top-8 rounded-xl bg-primary p-3 text-white shadow-lg sm:-right-5 sm:rounded-2xl sm:p-4">
                  <Users size={25} />
                </div>

                <div className="absolute -bottom-2 -left-2 rounded-xl bg-pink-500 p-3 text-white shadow-lg sm:-bottom-3 sm:-left-3 sm:rounded-2xl sm:p-4">
                  <Wallet size={25} />
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =================================================
          8. WHY CHOOSE US
      ================================================= */}

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            label="WHY UNIPROJECTS?"
            title="More Than Just a Project Provider"
            description="We focus on helping students understand what they build, not simply providing project files."
          />

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="flex min-w-0 gap-4 sm:gap-5"
                >

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-primary sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon size={25} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-base font-extrabold text-heading sm:text-lg">
                      {feature.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-text">
                      {feature.description}
                    </p>
                  </div>

                </div>
              );
            })}

          </div>

        </div>
      </section>

      {/* =================================================
          9. TESTIMONIALS
      ================================================= */}

      <section className="bg-white px-4 py-12 sm:px-6 sm:py-20 lg:py-24">

        <div className="mx-auto max-w-7xl">

          <SectionHeading
            label="STUDENT EXPERIENCES"
            title="What Students Say About Us"
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {testimonials.map((item) => (
              <div
                key={item.name}
                className="min-w-0 rounded-2xl border border-purple-100 bg-background p-5 sm:rounded-3xl sm:p-8"
              >

                <div className="flex gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={17}
                      fill="currentColor"
                    />
                  ))}
                </div>

                <p className="mt-5 text-sm leading-7 text-gray-600 sm:mt-6 sm:text-base sm:leading-8">
                  "{item.message}"
                </p>

                <div className="mt-6 flex items-center gap-3 sm:mt-7 sm:gap-4">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-200 text-sm font-extrabold text-primary sm:h-12 sm:w-12">
                    {item.initials}
                  </div>

                  <div className="min-w-0">
                    <h3 className="break-words text-sm font-extrabold text-heading sm:text-base">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-xs text-text sm:text-sm">
                      {item.role}
                    </p>
                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      {/* =================================================
          10. SUPPORT
      ================================================= */}

      <section className="px-4 py-12 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl rounded-3xl bg-purple-50 p-5 sm:rounded-[30px] sm:p-10 md:p-14">

          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">

            <div className="min-w-0">

              <span className="text-xs font-extrabold tracking-widest text-accent sm:text-sm">
                WE ARE HERE TO HELP
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-heading sm:text-4xl">
                Need Help With Your Project?
              </h2>

              <p className="mt-5 text-sm leading-7 text-text sm:text-base sm:leading-8">
                Have questions about project selection, development or
                implementation? Our support team is available 24/7.
              </p>

              <Link
                to="/contact-s"
                className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition hover:bg-primary-light sm:mt-8 sm:w-auto sm:text-base"
              >
                Contact Support
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5">

              <div className="rounded-2xl bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7">
                <Headphones size={28} className="text-primary sm:h-9 sm:w-9" />

                <h3 className="mt-4 text-sm font-extrabold text-heading sm:mt-5 sm:text-base">
                  24/7 Support
                </h3>

                <p className="mt-2 text-xs leading-6 text-text sm:text-sm">
                  Support availability around the clock.
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7">
                <Clock size={28} className="text-primary sm:h-9 sm:w-9" />

                <h3 className="mt-4 text-sm font-extrabold text-heading sm:mt-5 sm:text-base">
                  Within 1 Hour
                </h3>

                <p className="mt-2 text-xs leading-6 text-text sm:text-sm">
                  Target response time for customer queries.
                </p>
              </div>

              <div className="col-span-2 rounded-2xl bg-primary p-5 text-white sm:rounded-3xl sm:p-7">

                <MessageCircle size={30} />

                <h3 className="mt-4 text-lg font-extrabold sm:text-xl">
                  Let's Talk About Your Idea
                </h3>

                <p className="mt-2 text-sm leading-6 text-purple-100">
                  We're ready to help you move forward.
                </p>

              </div>

            </div>

          </div>

        </div>
      </section>

    </main>
  );
}

export default Home;