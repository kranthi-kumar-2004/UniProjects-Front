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
  TicketPercent,
} from "lucide-react";

import { Link } from "react-router-dom";

/* =====================================================
   HOMEPAGE CONTENT
   Modify all homepage text, cards and data here.
===================================================== */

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
    title: "24/7 Support",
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
    description: "Get assistance to understand technologies and implementation.",
  },
];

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
    description: "Interactive sessions explaining project architecture and workflow.",
  },
  {
    icon: Headphones,
    title: "Technical Support",
    description: "Get technical assistance whenever you need project guidance.",
  },
];

const testimonials = [
  {
    name: "Rahul Kumar",
    role: "Final Year Student",
    message: "The project explanation session helped me understand the technologies and workflow clearly.",
    initials: "RK",
  },
  {
    name: "Priya Sharma",
    role: "Computer Science Student",
    message: "I received complete documentation and deployment assistance. The technical guidance was useful.",
    initials: "PS",
  },
  {
    name: "Arjun Reddy",
    role: "Engineering Student",
    message: "The team helped me turn my project idea into a working application.",
    initials: "AR",
  },
];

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

/* =====================================================
   MAIN HOMEPAGE COMPONENT
===================================================== */

function HomePage() {
  return (
    <main className="overflow-hidden">

      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="relative overflow-hidden px-4 pb-14 pt-8 sm:px-6 sm:pb-20 sm:pt-16 lg:pt-24">

        <div className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-pink-200/40 blur-3xl" />
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-purple-200/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">

          {/* Mobile Login and Register */}
          <div className="mb-8 flex gap-3 md:hidden">

            <Link
              to="/login"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-4 py-3 font-bold text-primary"
            >
              <LogIn size={18} />
              Login
            </Link>

            <Link
              to="/register"
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-bold text-white"
            >
              <UserPlus size={18} />
              Register
            </Link>

          </div>

          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-200 bg-white px-4 py-2 text-xs font-semibold text-primary shadow-sm sm:text-sm">
                <Sparkles size={16} className="text-accent" />
                Your academic journey starts here
              </div>

              <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
                Build Your Project.
                <span className="mt-2 block text-primary">
                  Understand Every Line.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-text sm:text-lg">
                From project ideas to deployment, documentation and technical
                guidance, we help you build projects and understand every step.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <Link
                  to="/projects"
                  className="flex items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-white shadow-lg shadow-purple-200 transition hover:-translate-y-1 hover:bg-primary-light"
                >
                  Explore Projects
                  <ArrowRight size={19} />
                </Link>

                <Link
                  to="/custom-project"
                  className="flex items-center justify-center rounded-xl border border-purple-200 bg-white px-7 py-4 font-bold text-primary transition hover:bg-purple-50"
                >
                  Build My Idea
                </Link>

              </div>

              <div className="mt-8 flex flex-col gap-3 text-sm font-medium text-gray-600 sm:flex-row sm:gap-6">

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-500" />
                  Complete Project Support
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-500" />
                  Live Explanation
                </span>

              </div>

            </div>

            {/* Hero Illustration */}

            <div className="relative mx-auto flex h-[340px] w-full max-w-[520px] items-center justify-center sm:h-[450px]">

              <div className="absolute h-64 w-64 rounded-full bg-purple-200/50 blur-2xl sm:h-80 sm:w-80" />

              <div className="relative z-10 flex h-40 w-40 flex-col items-center justify-center rounded-[28px] border border-white/70 bg-white/90 shadow-2xl shadow-purple-200 backdrop-blur sm:h-60 sm:w-60 sm:rounded-[35px]">

                <GraduationCap size={55} className="text-primary sm:h-[75px] sm:w-[75px]" />

                <h3 className="mt-2 text-lg font-extrabold text-primary sm:mt-3 sm:text-xl">
                  UniProjects
                </h3>

                <p className="text-xs font-medium text-gray-500">
                  Learn. Build. Grow.
                </p>

              </div>

              <div className="orbit-container">

                {orbitCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.label}
                      className="orbit-card"
                      style={{ animationDelay: card.delay }}
                    >
                      <div className="flex items-center gap-2 rounded-xl border border-white/80 bg-white px-2 py-2 shadow-xl shadow-purple-200/50 sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-4">

                        <Icon size={20} className={card.color} />

                        <span className="whitespace-nowrap text-[10px] font-bold text-gray-700 sm:text-base">
                          {card.label}
                        </span>

                      </div>
                    </div>
                  );
                })}

              </div>

              <div className="absolute -right-1 top-1/2 z-30 rounded-xl bg-primary p-3 text-white shadow-xl sm:rounded-2xl sm:p-4">
                <Cloud size={22} />
              </div>

              <div className="absolute -left-1 top-1/2 z-30 rounded-xl bg-white p-3 text-purple-500 shadow-xl sm:rounded-2xl sm:p-4">
                <Sparkles size={22} />
              </div>

            </div>

          </div>

        </div>

        <style>{`
          .orbit-container {
            --orbit-radius: 135px;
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
              --orbit-radius: 170px;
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
          FEATURED PROJECTS
      ================================================= */}

      <section className="px-4 py-16 sm:px-6 sm:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-10 flex flex-wrap items-end justify-between gap-5">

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

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {projects.map((project) => (
              <div
                key={project.id}
                className="overflow-hidden rounded-3xl border border-purple-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >

                <div className={`flex h-44 items-center justify-center bg-gradient-to-br sm:h-52 ${project.color}`}>
                  <span className="text-7xl">{project.icon}</span>
                </div>

                <div className="p-5 sm:p-6">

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

      {/* =================================================
          CATEGORIES
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">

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

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Link
                  key={category.name}
                  to={`/categories/${encodeURIComponent(category.name)}`}
                  className="group rounded-2xl border border-purple-100 bg-background p-4 transition duration-300 hover:-translate-y-1 hover:border-purple-300 hover:bg-white hover:shadow-xl sm:p-6"
                >

                  <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl sm:h-14 sm:w-14 ${category.color}`}>
                    <Icon size={25} />
                  </div>

                  <h3 className="text-sm font-bold text-heading transition group-hover:text-primary sm:text-base">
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
          SERVICES
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-12 text-center">

            <span className="font-bold text-accent">OUR SERVICES</span>

            <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
              Everything You Need in One Place
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-text">
              We provide complete project assistance from development to explanation.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-3xl border border-purple-100 bg-background p-6 transition hover:-translate-y-1 hover:bg-white hover:shadow-xl sm:p-8"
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

      {/* =================================================
          HOW IT WORKS
      ================================================= */}

      <section className="px-4 py-16 sm:px-6 sm:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="font-bold text-accent">SIMPLE PROCESS</span>

            <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
              How UniProjects Works
            </h2>

          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">

            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="text-center">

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

      {/* =================================================
          CUSTOM DEVELOPMENT
      ================================================= */}

      <section className="px-4 py-14 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-primary sm:rounded-[35px]">

          <div className="grid items-center gap-10 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-2 lg:px-16">

            <div className="text-white">

              <span className="rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
                HAVE YOUR OWN IDEA?
              </span>

              <h2 className="mt-7 text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                Your Idea Deserves to Become Reality.
              </h2>

              <p className="mt-6 max-w-xl leading-8 text-purple-100">
                Tell us your project idea and requirements. Our development
                team will work with you to build a solution that matches
                your academic goals.
              </p>

              <Link
                to="/custom-project"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 font-bold text-primary transition hover:bg-purple-50 sm:w-auto"
              >
                Start Your Project
                <ArrowRight size={19} />
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">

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
                    className="rounded-3xl border border-white/20 bg-white/10 p-5 text-white backdrop-blur transition hover:bg-white/20 sm:p-7"
                  >
                    <Icon size={30} />
                    <h3 className="mt-5 text-sm font-bold sm:text-base">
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
          REFERRAL REWARDS
      ================================================= */}

      <section className="px-4 py-16 sm:px-6 sm:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-10 overflow-hidden rounded-[28px] bg-gradient-to-br from-pink-100 to-purple-200 p-6 sm:rounded-[35px] sm:p-10 md:p-14 lg:grid-cols-2">

            <div>

              <span className="inline-flex items-center gap-2 font-bold text-primary">
                <Sparkles size={17} />
                REFER & EARN
              </span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight text-heading sm:text-4xl md:text-5xl">
                Invite Friends. Earn 5% Cashback!
              </h2>

              <p className="mt-5 leading-8 text-text">
                Share your referral code with friends. When your referred
                friend successfully purchases a project, you earn 5%
                cashback on their eligible purchase. Your rewards will
                be credited to your UniProjects Rewards account.
              </p>

              <div className="mt-6 space-y-3">

                <div className="flex items-center gap-3 text-sm font-semibold text-heading">
                  <CheckCircle2 size={19} className="shrink-0 text-green-600" />
                  Invite friends using your referral code.
                </div>

                <div className="flex items-center gap-3 text-sm font-semibold text-heading">
                  <CheckCircle2 size={19} className="shrink-0 text-green-600" />
                  Earn when your friend successfully purchases.
                </div>

                <div className="flex items-center gap-3 text-sm font-semibold text-heading">
                  <CheckCircle2 size={19} className="shrink-0 text-green-600" />
                  Track and redeem cashback in Rewards.
                </div>

              </div>

              <Link
                to="/rewards"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:bg-primary-light sm:w-auto"
              >
                Explore Rewards
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="flex justify-center py-6">

              <div className="relative flex h-64 w-64 flex-col items-center justify-center rounded-full bg-white shadow-2xl sm:h-72 sm:w-72">

                <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-purple-100 text-primary sm:h-20 sm:w-20">
                  <Gift size={40} />
                </div>

                <h3 className="mt-5 text-5xl font-extrabold text-primary">
                  5%
                </h3>

                <p className="mt-2 font-bold text-gray-600">
                  Referral Cashback
                </p>

                <div className="absolute -right-3 top-8 rounded-2xl bg-primary p-4 text-white shadow-lg sm:-right-5">
                  <Users size={27} />
                </div>

                <div className="absolute -bottom-3 -left-3 rounded-2xl bg-pink-500 p-4 text-white shadow-lg">
                  <Wallet size={27} />
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* =================================================
          WHY CHOOSE US
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">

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

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div key={feature.title} className="flex gap-4 sm:gap-5">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-100 text-primary sm:h-14 sm:w-14">
                    <Icon size={25} />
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

      {/* =================================================
          TESTIMONIALS
      ================================================= */}

      <section className="bg-white px-4 py-16 sm:px-6 sm:py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <span className="font-bold text-accent">STUDENT EXPERIENCES</span>

            <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
              What Students Say About Us
            </h2>

          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {testimonials.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-purple-100 bg-background p-6 sm:p-8"
              >

                <div className="flex gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill="currentColor" />
                  ))}
                </div>

                <p className="mt-6 leading-8 text-gray-600">
                  "{item.message}"
                </p>

                <div className="mt-7 flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-200 font-extrabold text-primary">
                    {item.initials}
                  </div>

                  <div>
                    <h3 className="font-extrabold text-heading">
                      {item.name}
                    </h3>

                    <p className="text-sm text-text">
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
          SUPPORT
      ================================================= */}

      <section className="px-4 py-14 sm:px-6 sm:py-20">

        <div className="mx-auto max-w-7xl rounded-[28px] bg-purple-50 p-6 sm:rounded-[30px] sm:p-10 md:p-14">

          <div className="grid items-center gap-10 md:grid-cols-2">

            <div>

              <span className="font-bold text-accent">
                WE ARE HERE TO HELP
              </span>

              <h2 className="mt-4 text-3xl font-extrabold text-heading md:text-4xl">
                Need Help With Your Project?
              </h2>

              <p className="mt-5 leading-8 text-text">
                Have questions about project selection, development or
                implementation? Our support team is available 24/7.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:bg-primary-light sm:w-auto"
              >
                Contact Support
                <ArrowRight size={18} />
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-5">

              <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-7">
                <Headphones size={30} className="text-primary" />
                <h3 className="mt-5 font-extrabold text-heading">
                  24/7 Support
                </h3>
                <p className="mt-2 text-sm text-text">
                  Support availability around the clock.
                </p>
              </div>

              <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-7">
                <Clock size={30} className="text-primary" />
                <h3 className="mt-5 font-extrabold text-heading">
                  Within 1 Hour
                </h3>
                <p className="mt-2 text-sm text-text">
                  Target response time for customer queries.
                </p>
              </div>

              <div className="col-span-2 rounded-3xl bg-primary p-6 text-white sm:p-7">
                <MessageCircle size={35} />
                <h3 className="mt-4 text-xl font-extrabold">
                  Let's Talk About Your Idea
                </h3>
                <p className="mt-2 text-sm text-purple-100">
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

export default HomePage;