import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    ArrowRight,
    ShieldCheck,
    Loader2,
    AlertCircle,
    ShoppingBag,
    LockKeyhole,
    CheckCircle2
} from "lucide-react";
import api from "../services/api";

function Checkout() {
    const navigate = useNavigate();
    const location = useLocation();

    const projectId =
        location.state?.projectId ||
        location.state?.project?.id ||
        sessionStorage.getItem("selectedProjectId");

    const [project, setProject] = useState(location.state?.project || null);
    const [loading, setLoading] = useState(true);
    const [purchasing, setPurchasing] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let mounted = true;

        const fetchProject = async () => {
            if (!projectId) {
                setError("No project selected. Please select a project first.");
                setLoading(false);
                return;
            }

            try {
                const response = await api.get(`/projects/${projectId}`);

                if (mounted) {
                    setProject(response.data);
                }
            } catch (err) {
                if (mounted) {
                    setError(
                        err.response?.data?.message ||
                        "Unable to load project details."
                    );
                }
            } finally {
                if (mounted) setLoading(false);
            }
        };

        fetchProject();

        return () => {
            mounted = false;
        };
    }, [projectId]);

    const formatPrice = (price) =>
        new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        }).format(Number(price || 0));

    const handlePurchase = async () => {
        if (!project?.id || purchasing) return;

        if (!project.available) {
            setError("This project is currently unavailable.");
            return;
        }

        try {
            setPurchasing(true);
            setError("");

            const response = await api.post(`/purchases/${project.id}`);

            const purchasedProject = response.data;

            sessionStorage.removeItem("selectedProjectId");

            if (purchasedProject.workspaceId) {
                navigate(`/workspace/${purchasedProject.workspaceId}`, {
                    replace: true,
                    state: { purchased: true }
                });
            } else {
                navigate("/my-projects", { replace: true });
            }
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Purchase failed. Please try again."
            );
        } finally {
            setPurchasing(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-[#FFF4FA]">
                <div className="text-center">
                    <Loader2 className="animate-spin mx-auto text-purple-700" size={34} />
                    <p className="mt-3 text-sm text-gray-500">
                        Loading checkout...
                    </p>
                </div>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center bg-[#FFF4FA]">
                <AlertCircle size={40} className="text-red-500" />

                <h2 className="mt-4 text-xl font-bold text-[#241735]">
                    Unable to Open Checkout
                </h2>

                <p className="mt-2 text-sm text-gray-500 max-w-md">
                    {error}
                </p>

                <Link
                    to="/projects"
                    className="mt-6 bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold"
                >
                    Explore Projects
                </Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#FFF4FA] px-4 py-6 sm:px-6 sm:py-10">
            <div className="max-w-6xl mx-auto">

                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="inline-flex items-center gap-2 text-purple-700 font-semibold text-sm mb-7"
                >
                    <ArrowLeft size={18} />
                    Back to Project
                </button>

                <div className="mb-7">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-[#241735]">
                        Confirm Your Purchase
                    </h1>

                    <p className="text-sm text-gray-500 mt-2">
                        Review your project and confirm your purchase.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    <section className="lg:col-span-2 space-y-5">

                        <div className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-7">
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-11 h-11 rounded-xl bg-purple-100 flex items-center justify-center">
                                    <ShoppingBag className="text-purple-700" />
                                </div>

                                <div>
                                    <h2 className="font-bold text-[#241735]">
                                        Purchase Information
                                    </h2>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Single project purchase
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl bg-purple-50 p-4">
                                <p className="font-semibold text-purple-900">
                                    Your UniProjects Account
                                </p>

                                <p className="text-sm text-gray-600 mt-2 leading-relaxed">
                                    This project will be assigned to your registered account.
                                    You can access it anytime from My Projects.
                                </p>
                            </div>

                            <div className="mt-5 flex items-start gap-3">
                                <ShieldCheck className="text-green-600 shrink-0" size={22} />

                                <div>
                                    <p className="font-semibold text-sm text-gray-700">
                                        Purchase verification
                                    </p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        Your purchase will be recorded by the UniProjects backend.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-7">
                            <h2 className="font-bold text-[#241735]">
                                What happens next?
                            </h2>

                            <div className="mt-5 space-y-4">
                                {[
                                    "Your project workspace will be created.",
                                    "You can access project resources and milestones.",
                                    "You can communicate with the project team."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle2
                                            size={19}
                                            className="text-green-600 shrink-0 mt-0.5"
                                        />
                                        <p className="text-sm text-gray-600">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <aside>
                        <div className="bg-white rounded-2xl border border-purple-100 p-5 sm:p-6 lg:sticky lg:top-24">

                            <h2 className="text-xl font-bold text-[#241735] mb-5">
                                Order Summary
                            </h2>

                            <div className="flex items-start gap-3">
                                {project.thumbnailUrl ? (
                                    <img
                                        src={project.thumbnailUrl}
                                        alt={project.projectTitle}
                                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                                    />
                                ) : (
                                    <div className="w-20 h-20 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
                                        <ShoppingBag className="text-purple-700" size={28} />
                                    </div>
                                )}

                                <div className="min-w-0">
                                    <h3 className="font-bold text-sm text-[#241735] break-words">
                                        {project.projectTitle}
                                    </h3>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {project.category}
                                    </p>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 mt-6 pt-5">
                                <div className="flex justify-between text-sm text-gray-500">
                                    <span>Project Price</span>
                                    <span>{formatPrice(project.price)}</span>
                                </div>

                                <div className="flex justify-between font-bold text-lg mt-4">
                                    <span>Total</span>
                                    <span className="text-purple-700">
                                        {formatPrice(project.price)}
                                    </span>
                                </div>
                            </div>

                            {!project.available && (
                                <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
                                    This project is currently unavailable.
                                </div>
                            )}

                            {error && (
                                <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100 flex gap-2 text-red-700">
                                    <AlertCircle size={18} className="shrink-0" />
                                    <p className="text-sm">{error}</p>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={handlePurchase}
                                disabled={purchasing || !project.available}
                                className="mt-6 w-full min-h-12 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50 transition"
                            >
                                {purchasing ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        Confirm Purchase
                                        <ArrowRight size={18} />
                                    </>
                                )}
                            </button>

                            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
                                <LockKeyhole size={14} />
                                Secure account-based purchase
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default Checkout;