import { useState } from "react";
import { Link } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    CheckCircle2,
    Code2,
    Lightbulb,
    LoaderCircle,
    Send,
    Sparkles,
    X
} from "lucide-react";
import api from "../services/api";

const initialForm = {
    projectTitle: "",
    projectDescription: "",
    requiredTechnologies: "",
    referenceUrl: "",
    proposedBudget: ""
};

const inputClass =
    "mt-2 min-h-12 w-full min-w-0 rounded-xl border border-purple-100 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-2 focus:ring-purple-100";

const labelClass = "text-sm font-semibold text-gray-700";

function CustomProject() {
    const [form, setForm] = useState(initialForm);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);
    const [requestId, setRequestId] = useState(null);

    const updateField = (event) => {
        const { name, value } = event.target;

        setForm(current => ({
            ...current,
            [name]: value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (form.projectTitle.trim().length === 0) {
            setError("Please enter your project title.");
            return;
        }

        if (form.projectDescription.trim().length === 0) {
            setError("Please describe your project.");
            return;
        }

        const technologies = form.requiredTechnologies
            .split(",")
            .map(item => item.trim())
            .filter(Boolean);

        const budget =
            form.proposedBudget.trim() === ""
                ? null
                : Number(form.proposedBudget);

        if (budget !== null && (!Number.isFinite(budget) || budget < 0)) {
            setError("Please enter a valid budget.");
            return;
        }

        const payload = {
            projectTitle: form.projectTitle.trim(),
            projectDescription: form.projectDescription.trim(),
            requiredTechnologies: technologies,
            referenceUrl: form.referenceUrl.trim() || null,
            proposedBudget: budget
        };

        try {
            setLoading(true);

            const response = await api.post("/custom-requests", payload);

            setRequestId(response.data?.id || null);
            setSuccess(true);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Unable to submit your custom project request."
            );
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-[#FFF8FC] px-4 py-10">
                <section className="w-full max-w-lg rounded-3xl border border-purple-100 bg-white p-6 text-center shadow-xl sm:p-10">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                        <CheckCircle2 size={34} />
                    </div>

                    <h1 className="mt-5 text-2xl font-extrabold text-gray-900">
                        Request Submitted!
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-gray-600">
                        Your custom project request has been submitted successfully.
                        Our team will review your requirements.
                    </p>

                    {requestId && (
                        <p className="mt-3 text-sm font-semibold text-purple-700">
                            Request ID: #{requestId}
                        </p>
                    )}

                    <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Link
                            to="/my-custom-requests"
                            className="min-h-12 flex items-center justify-center rounded-xl bg-purple-700 px-4 py-3 text-sm font-bold text-white"
                        >
                            My Requests
                        </Link>

                        <Link
                            to="/projects"
                            className="min-h-12 flex items-center justify-center rounded-xl border border-purple-200 px-4 py-3 text-sm font-bold text-purple-700"
                        >
                            Explore Projects
                        </Link>
                    </div>
                </section>
            </main>
        );
    }

    return (
        <main className="min-h-screen overflow-x-hidden bg-[#FFF8FC]">

            <section className="bg-gradient-to-br from-purple-100 via-pink-50 to-white px-4 pb-10 pt-7 sm:px-6 sm:pb-14 sm:pt-10">
                <div className="mx-auto max-w-5xl">
                    <Link
                        to="/projects"
                        className="inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-purple-700"
                    >
                        <ArrowLeft size={17} />
                        Back to projects
                    </Link>

                    <div className="mx-auto mt-7 max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-purple-700 shadow-sm">
                            <Sparkles size={15} />
                            CUSTOM PROJECT REQUEST
                        </span>

                        <h1 className="mt-5 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl md:text-5xl">
                            Have an idea?
                            <span className="block text-purple-700">
                                Let's build it together.
                            </span>
                        </h1>

                        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600">
                            Tell us what you want to create. Share your project
                            requirements, technologies and budget.
                        </p>
                    </div>
                </div>
            </section>

            <section className="px-3 py-7 sm:px-6 sm:py-10">
                <div className="mx-auto grid w-full max-w-5xl gap-6 lg:grid-cols-[minmax(0,1fr)_290px]">

                    <form
                        onSubmit={handleSubmit}
                        className="min-w-0 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm sm:rounded-3xl sm:p-7"
                    >
                        <div className="mb-6 flex items-start gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                                <Lightbulb size={22} />
                            </div>

                            <div>
                                <h2 className="text-lg font-extrabold text-gray-900">
                                    Project Requirements
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Fields marked with * are required.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">

                            <label className={labelClass}>
                                Project title *
                                <input
                                    name="projectTitle"
                                    value={form.projectTitle}
                                    onChange={updateField}
                                    className={inputClass}
                                    placeholder="e.g. Hospital Management System"
                                    maxLength={200}
                                    required
                                />
                            </label>

                            <label className={labelClass}>
                                Describe your project *
                                <textarea
                                    name="projectDescription"
                                    value={form.projectDescription}
                                    onChange={updateField}
                                    className={`${inputClass} min-h-36 resize-y`}
                                    placeholder="Explain your project idea, problem statement, expected features and workflow..."
                                    required
                                />
                            </label>

                            <label className={labelClass}>
                                Required technologies
                                <input
                                    name="requiredTechnologies"
                                    value={form.requiredTechnologies}
                                    onChange={updateField}
                                    className={inputClass}
                                    placeholder="React, Spring Boot, MySQL"
                                />
                                <span className="block mt-1 text-xs font-normal text-gray-400">
                                    Separate technologies using commas.
                                </span>
                            </label>

                            <label className={labelClass}>
                                Reference URL (optional)
                                <input
                                    type="url"
                                    name="referenceUrl"
                                    value={form.referenceUrl}
                                    onChange={updateField}
                                    className={inputClass}
                                    placeholder="https://example.com"
                                />
                            </label>

                            <label className={labelClass}>
                                Proposed budget (₹)
                                <input
                                    type="number"
                                    name="proposedBudget"
                                    value={form.proposedBudget}
                                    onChange={updateField}
                                    className={inputClass}
                                    placeholder="e.g. 5000"
                                    min="0"
                                    step="0.01"
                                />
                            </label>
                        </div>

                        {error && (
                            <div
                                role="alert"
                                className="mt-5 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700"
                            >
                                <X size={18} className="shrink-0" />
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? (
                                <LoaderCircle className="animate-spin" size={18} />
                            ) : (
                                <Send size={17} />
                            )}

                            {loading ? "Submitting..." : "Submit Custom Request"}
                        </button>

                        <p className="mt-3 text-center text-xs leading-5 text-gray-400">
                            Submitting a request does not confirm an order.
                            Our team will review your requirements and provide a quote.
                        </p>
                    </form>

                    <aside className="h-fit rounded-2xl border border-purple-100 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6 lg:sticky lg:top-24">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
                            <Code2 size={24} />
                        </div>

                        <h2 className="mt-4 text-lg font-extrabold text-gray-900">
                            Your idea, our expertise
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-gray-600">
                            We help turn your concept into a working academic project
                            and explain how it works.
                        </p>

                        <div className="mt-5 space-y-4">
                            {[
                                ["01", "Share your idea", "Tell us what you want to build."],
                                ["02", "Review and quotation", "Our team reviews your requirements."],
                                ["03", "Accept the quote", "Review the proposed price and delivery time."]
                            ].map(([number, title, description]) => (
                                <div key={number} className="flex gap-3">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-50 text-xs font-extrabold text-purple-700">
                                        {number}
                                    </span>

                                    <div>
                                        <h3 className="text-sm font-bold text-gray-800">
                                            {title}
                                        </h3>
                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            {description}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </aside>
                </div>
            </section>
        </main>
    );
}

export default CustomProject;