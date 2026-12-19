import {
    GraduationCap,
    Target,
    Lightbulb,
    Rocket,
    Users,
    ShieldCheck,
    Code2,
    HeartHandshake,
    ArrowRight,
    CheckCircle2
} from "lucide-react";

import { Link } from "react-router-dom";

const values = [
    {
        icon: Lightbulb,
        title: "Practical Learning",
        description:
            "We believe students learn best by understanding real-world projects, technologies, and development workflows."
    },
    {
        icon: ShieldCheck,
        title: "Quality & Reliability",
        description:
            "We focus on delivering well-structured projects with documentation and technical guidance."
    },
    {
        icon: HeartHandshake,
        title: "Student Support",
        description:
            "We support students throughout their project journey, from selecting a project to understanding its implementation."
    },
    {
        icon: Rocket,
        title: "Innovation",
        description:
            "We encourage creative ideas and help transform them into practical software solutions."
    }
];

const steps = [
    "Choose a ready-made project or share your own idea.",
    "Discuss requirements and select suitable technologies.",
    "Get your project developed and configured.",
    "Receive documentation and presentation materials.",
    "Understand the project through a live explanation session."
];

export default function About() {
    return (
        <div className="overflow-hidden bg-white">

            {/* HERO */}
            <section className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white sm:px-8 sm:py-28">

                <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl" />
                <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="relative mx-auto max-w-6xl">

                    <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
                        <GraduationCap size={16} />
                        ABOUT UNIPROJECTS
                    </span>

                    <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                        Turning Student Ideas Into
                        <span className="block text-blue-400">
                            Real-World Projects.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                        UniProjects helps students bring their academic project
                        ideas to life through project development, deployment,
                        documentation, and practical technical guidance.
                    </p>

                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">

                        <Link
                            to="/projects"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
                        >
                            Explore Projects
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/services"
                            className="inline-flex items-center justify-center rounded-xl border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                        >
                            Explore Our Services
                        </Link>

                    </div>

                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="px-5 py-16 sm:px-8 sm:py-24">

                <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

                    <div>

                        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Who We Are
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
                            More Than Just
                            <span className="text-blue-600"> Project Development</span>
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            UniProjects is a student-focused project platform
                            designed to make academic project development
                            easier and more accessible.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            We provide ready-made projects and custom
                            development services. Our approach goes beyond
                            delivering project files. We also help students
                            understand the technologies, architecture, and
                            workflow behind their projects.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Our goal is to make project development a
                            meaningful learning experience.
                        </p>

                    </div>

                    <div className="relative">

                        <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-7 text-white shadow-xl sm:p-10">

                            <div className="rounded-2xl bg-white/10 p-4 inline-flex">
                                <Code2 size={35} />
                            </div>

                            <h3 className="mt-7 text-2xl font-bold">
                                Build. Learn. Grow.
                            </h3>

                            <p className="mt-4 leading-7 text-blue-100">
                                We connect project development with practical
                                understanding, helping students gain more
                                confidence in their technical journey.
                            </p>

                            <div className="mt-8 space-y-4">

                                {[
                                    "Ready-made academic projects",
                                    "Custom project development",
                                    "Deployment assistance",
                                    "Documentation and PPT",
                                    "Technical guidance"
                                ].map(item => (
                                    <div
                                        key={item}
                                        className="flex items-center gap-3 text-sm font-medium"
                                    >
                                        <CheckCircle2
                                            size={19}
                                            className="shrink-0 text-blue-200"
                                        />
                                        {item}
                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* MISSION & VISION */}
            <section className="bg-slate-50 px-5 py-16 sm:px-8 sm:py-20">

                <div className="mx-auto max-w-6xl">

                    <div className="mx-auto max-w-2xl text-center">

                        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            Our Purpose
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            Why UniProjects?
                        </h2>

                    </div>

                    <div className="mt-12 grid gap-6 md:grid-cols-2">

                        <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9">

                            <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600">
                                <Target size={28} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-slate-900">
                                Our Mission
                            </h3>

                            <p className="mt-4 leading-8 text-slate-600">
                                To simplify academic project development by
                                providing students with accessible projects,
                                quality development services, and practical
                                technical guidance.
                            </p>

                        </div>

                        <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm sm:p-9">

                            <div className="inline-flex rounded-2xl bg-indigo-50 p-4 text-indigo-600">
                                <Rocket size={28} />
                            </div>

                            <h3 className="mt-6 text-2xl font-bold text-slate-900">
                                Our Vision
                            </h3>

                            <p className="mt-4 leading-8 text-slate-600">
                                To become a trusted platform where students
                                can explore ideas, develop practical solutions,
                                and gain the confidence to understand and
                                present their technical work.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

            {/* VALUES */}
            <section className="px-5 py-16 sm:px-8 sm:py-24">

                <div className="mx-auto max-w-6xl">

                    <div className="max-w-2xl">

                        <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                            What Matters To Us
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                            Our Core Values
                        </h2>

                        <p className="mt-4 leading-7 text-slate-500">
                            The principles that guide our approach to
                            project development and student support.
                        </p>

                    </div>

                    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

                        {values.map((value, index) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="rounded-2xl border border-gray-100 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                                >

                                    <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                                        <Icon size={25} />
                                    </div>

                                    <h3 className="mt-5 font-bold text-slate-900">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-500">
                                        {value.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/* OUR PROCESS */}
            <section className="bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-24">

                <div className="mx-auto max-w-5xl">

                    <div className="text-center">

                        <span className="text-sm font-bold uppercase tracking-widest text-blue-400">
                            How We Work
                        </span>

                        <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                            Your Project Journey
                        </h2>

                    </div>

                    <div className="mt-12 space-y-5">

                        {steps.map((step, index) => (
                            <div
                                key={step}
                                className="flex items-start gap-5 rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6"
                            >

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 font-bold">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <p className="pt-2 text-sm leading-7 text-slate-300 sm:text-base">
                                    {step}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>

            </section>

            {/* CTA */}
            <section className="px-5 py-16 sm:px-8 sm:py-20">

                <div className="mx-auto max-w-5xl rounded-3xl bg-blue-600 px-6 py-12 text-center text-white sm:px-12 sm:py-16">

                    <Users size={38} className="mx-auto text-blue-200" />

                    <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl">
                        Have a Project Idea?
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl leading-7 text-blue-100">
                        Explore our projects or share your idea with us.
                        Let's turn your concept into a working solution.
                    </p>

                    <Link
                        to="/projects"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
                    >
                        Explore Projects
                        <ArrowRight size={18} />
                    </Link>

                </div>

            </section>

        </div>
    );
}