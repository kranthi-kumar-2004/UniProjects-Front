import {
    Mail,
    MessageCircle,
    ArrowUpRight,
    Headset
} from "lucide-react";

const Contact = () => {
    const email = "uniprojectsdev@gmail.com";

    // Replace with your actual WhatsApp number.
    const whatsappNumber = "91XXXXXXXXXX";

    return (
        <div className="min-h-screen bg-slate-50">

            {/* Hero */}
            <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
                <div className="mx-auto max-w-3xl text-center">

                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
                        <Headset size={17} />
                        Contact UniProjects
                    </span>

                    <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                        We're Here to
                        <span className="text-blue-600"> Help You</span>
                    </h1>

                    <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                        Have questions about our projects or services?
                        Get in touch with our team through email or WhatsApp.
                        We're happy to assist you.
                    </p>

                </div>
            </section>

            {/* Contact Options */}
            <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">

                <div className="mb-10 text-center">
                    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Get in Touch
                    </h2>

                    <p className="mt-3 text-sm text-slate-500 sm:text-base">
                        Choose your preferred way to contact us.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                    {/* Email */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-8">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                            <Mail size={28} />
                        </div>

                        <h3 className="mt-6 text-xl font-bold text-slate-900">
                            Email Support
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Send us your questions, project enquiries,
                            or feedback. Our team will get back to you.
                        </p>

                        <p className="mt-5 break-all font-semibold text-slate-800">
                            {email}
                        </p>

                        <a
                            href={`mailto:${email}`}
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
                        >
                            Send an Email
                            <ArrowUpRight size={18} />
                        </a>

                    </div>

                    {/* WhatsApp */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-8">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                            <MessageCircle size={28} />
                        </div>

                        <h3 className="mt-6 text-xl font-bold text-slate-900">
                            WhatsApp Support
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Need quick assistance? Message us directly
                            on WhatsApp for help with your enquiries.
                        </p>

                        <p className="mt-5 font-semibold text-slate-800">
                            Chat with our team
                        </p>

                        <a
                            href={`https://wa.me/${whatsappNumber}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
                        >
                            Chat on WhatsApp
                            <ArrowUpRight size={18} />
                        </a>

                    </div>

                </div>

            </section>

            {/* Footer Message */}
            <section className="px-4 pb-16 sm:px-6">
                <div className="mx-auto max-w-5xl rounded-2xl bg-slate-900 px-6 py-10 text-center sm:px-10">

                    <h2 className="text-2xl font-bold text-white">
                        Your Success Matters to Us
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        From selecting the right project to understanding
                        its implementation, UniProjects is here to support
                        your learning journey.
                    </p>

                </div>
            </section>

        </div>
    );
};

export default Contact;