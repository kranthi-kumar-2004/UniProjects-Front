import { useState } from "react";

import {
    Headset,
    MessageCircle,
    Clock,
    Mail,
    ChevronDown,
    Send,
    FileText,
    CreditCard,
    Code2,
    ShoppingBag,
    CheckCircle2
} from "lucide-react";

function Support() {

    const [activeFaq, setActiveFaq] = useState(0);

    const [formData, setFormData] = useState({
        subject: "",
        category: "Project Assistance",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const faqs = [
        {
            question: "What do I receive after purchasing a project?",
            answer: "Project deliverables depend on the selected package. They may include source code, project documentation, PPT, deployment assistance and a project explanation session. Check the individual project details before purchasing."
        },
        {
            question: "Can I request a custom project?",
            answer: "Yes. You can contact our team with your project idea, preferred technologies and requirements. Our team can discuss the feasibility and estimated cost."
        },
        {
            question: "How can I track my purchased project?",
            answer: "Visit My Projects from your dashboard to view your purchased projects and their available status information."
        },
        {
            question: "Can I get help understanding the source code?",
            answer: "Yes. Project explanation and technical assistance are part of the services offered according to the selected project package."
        },
        {
            question: "How does the referral program work?",
            answer: "Share your personal referral code with friends. When an eligible referred student purchases a project, you may receive a 10% discount coupon for your next project, subject to the referral program terms."
        },
        {
            question: "How do I get help with a payment?",
            answer: "Contact our support team with your order number and payment details. Never share your password, card PIN, CVV or OTP."
        }
    ];

    const categories = [
        {
            name: "Project Assistance",
            icon: Code2
        },
        {
            name: "Orders",
            icon: ShoppingBag
        },
        {
            name: "Payments",
            icon: CreditCard
        },
        {
            name: "Documentation",
            icon: FileText
        }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();

        // Support API integration will be added later.
        setSubmitted(true);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">

            {/* Hero */}

            <section className="bg-gradient-to-br from-[#54218A] to-[#873CC0] rounded-3xl p-7 md:p-10 text-white">

                <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-5">
                    <Headset size={30} />
                </div>

                <h1 className="text-2xl md:text-4xl font-bold">
                    How can we help you?
                </h1>

                <p className="text-purple-100 text-sm md:text-base mt-3 max-w-xl leading-7">
                    Need assistance with a project, order or payment?
                    Our support team is here to help you.
                </p>

                <div className="flex items-center gap-2 mt-6 text-sm text-purple-100">
                    <Clock size={18} />
                    <span>Support available 24/7 · Target response within 1 hour</span>
                </div>

            </section>

            {/* Contact Options */}

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div className="bg-white rounded-2xl border border-purple-100 p-5">
                    <div className="w-12 h-12 bg-purple-100 text-purple-700 rounded-xl flex items-center justify-center">
                        <MessageCircle size={23} />
                    </div>

                    <h3 className="font-bold text-[#241735] mt-4">
                        Project Support
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                        Get assistance with project implementation and technical questions.
                    </p>
                </div>

                <div className="bg-white rounded-2xl border border-purple-100 p-5">
                    <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-xl flex items-center justify-center">
                        <Mail size={23} />
                    </div>

                    <h3 className="font-bold text-[#241735] mt-4">
                        Customer Assistance
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                        Get help with orders, payments and account-related questions.
                    </p>
                </div>

            </section>

            {/* Support Categories */}

            <section>

                <h2 className="text-xl font-bold text-[#241735] mb-4">
                    What do you need help with?
                </h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">

                    {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <button
                                key={category.name}
                                onClick={() => {
                                    setFormData(prev => ({
                                        ...prev,
                                        category: category.name
                                    }));
                                }}
                                className={`bg-white border rounded-xl p-4 text-left transition ${
                                    formData.category === category.name
                                        ? "border-purple-500 bg-purple-50"
                                        : "border-purple-100 hover:border-purple-300"
                                }`}
                            >
                                <Icon size={23} className="text-purple-700" />

                                <p className="text-sm font-semibold text-gray-700 mt-3">
                                    {category.name}
                                </p>
                            </button>
                        );
                    })}

                </div>

            </section>

            {/* Contact Form */}

            <section className="bg-white border border-purple-100 rounded-2xl p-5 md:p-8">

                <h2 className="text-xl font-bold text-[#241735]">
                    Submit a Support Request
                </h2>

                <p className="text-sm text-gray-500 mt-2 mb-6">
                    Tell us what you need help with.
                </p>

                {submitted ? (

                    <div className="bg-green-50 rounded-xl p-6 text-center">
                        <CheckCircle2
                            size={35}
                            className="text-green-600 mx-auto"
                        />

                        <h3 className="font-bold text-green-800 mt-3">
                            Form demonstration completed
                        </h3>

                        <p className="text-sm text-green-700 mt-2">
                            The support form UI is ready. Connect the backend support API to submit requests to your team.
                        </p>

                        <button
                            onClick={() => {
                                setSubmitted(false);
                                setFormData({
                                    subject: "",
                                    category: "Project Assistance",
                                    message: ""
                                });
                            }}
                            className="mt-4 text-sm font-semibold text-green-800 underline"
                        >
                            Create another request
                        </button>
                    </div>

                ) : (

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Subject
                            </label>

                            <input
                                type="text"
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    subject: e.target.value
                                })}
                                placeholder="Enter your issue"
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-300"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Category
                            </label>

                            <select
                                value={formData.category}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    category: e.target.value
                                })}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none"
                            >
                                {categories.map(category => (
                                    <option key={category.name}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                                Describe your issue
                            </label>

                            <textarea
                                required
                                rows="5"
                                value={formData.message}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    message: e.target.value
                                })}
                                placeholder="Explain your issue in detail..."
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-300 resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-purple-700 hover:bg-purple-800 text-white px-7 py-3 rounded-xl font-semibold transition"
                        >
                            Submit Request
                            <Send size={17} />
                        </button>

                    </form>

                )}

            </section>

            {/* FAQs */}

            <section>

                <h2 className="text-xl font-bold text-[#241735] mb-5">
                    Frequently Asked Questions
                </h2>

                <div className="space-y-3">

                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="bg-white border border-purple-100 rounded-xl overflow-hidden"
                        >

                            <button
                                onClick={() => setActiveFaq(
                                    activeFaq === index ? -1 : index
                                )}
                                className="w-full flex items-center justify-between gap-4 p-5 text-left"
                            >
                                <span className="font-semibold text-sm text-gray-800">
                                    {faq.question}
                                </span>

                                <ChevronDown
                                    size={19}
                                    className={`shrink-0 text-purple-700 transition ${
                                        activeFaq === index ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {activeFaq === index && (
                                <div className="px-5 pb-5 text-sm text-gray-500 leading-7">
                                    {faq.answer}
                                </div>
                            )}

                        </div>
                    ))}

                </div>

            </section>

        </div>
    );
}

export default Support;