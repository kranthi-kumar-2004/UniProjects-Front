import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
    ArrowLeft,
    CheckCircle2,
    Clock,
    Code2,
    ArrowRight,
    AlertCircle,
    LoaderCircle,
    RefreshCw,
    FolderOpen
} from "lucide-react";

import api from "../services/api";

function ProjectDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [purchasedProject, setPurchasedProject] = useState(null);

    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState("");

    // Fetch project details and check purchase status
    const fetchProject = async () => {
        try {
            setLoading(true);
            setFetchError("");

            const [projectResult, purchasesResult] =
                await Promise.allSettled([
                    api.get(`/projects/${id}`),
                    api.get("/purchases/my-projects")
                ]);

            if (projectResult.status === "rejected") {
                throw projectResult.reason;
            }

            const projectData = projectResult.value.data;

            setProject(projectData);

            // Find whether user already purchased this project
            if (purchasesResult.status === "fulfilled") {

                const purchases = Array.isArray(purchasesResult.value.data)
                    ? purchasesResult.value.data
                    : [];

                const existingPurchase = purchases.find(
                    item =>
                        Number(item.projectId) === Number(projectData.id)
                );

                setPurchasedProject(existingPurchase || null);

            } else {

                console.error(
                    "Unable to check purchase status:",
                    purchasesResult.reason
                );

                setPurchasedProject(null);
            }

        } catch (error) {
            console.error("Project details error:", error);

            setFetchError(
                error.response?.data?.message ||
                "Unable to load project details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProject();
    }, [id]);

    // Buy Project
    const handleBuyNow = () => {
        if (!project || !project.available || purchasedProject) {
            return;
        }

        sessionStorage.setItem(
            "selectedProjectId",
            String(project.id)
        );

        navigate("/checkout", {
            state: {
                projectId: project.id,
                project
            }
        });
    };

    // Workspace navigation
    const handleWorkspace = () => {
        if (!purchasedProject) return;

        if (purchasedProject.workspaceId) {
            navigate(`/workspace/${purchasedProject.workspaceId}`);
        } else {
            navigate("/my-projects");
        }
    };

    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center bg-[#FFF8FC]">
                <LoaderCircle
                    className="animate-spin text-purple-700"
                    size={35}
                />
            </div>
        );
    }

    if (fetchError || !project) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center px-5 text-center bg-[#FFF8FC]">

                <AlertCircle size={35} className="text-red-500" />

                <h1 className="mt-5 text-2xl font-bold text-[#241735]">
                    Unable to Load Project
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                    {fetchError || "Project not found."}
                </p>

                <div className="flex flex-wrap justify-center gap-3 mt-6">

                    <button
                        onClick={fetchProject}
                        className="flex items-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white"
                    >
                        <RefreshCw size={16} />
                        Retry
                    </button>

                    <Link
                        to="/projects"
                        className="rounded-xl border border-purple-200 bg-white px-5 py-3 text-sm font-bold text-purple-700"
                    >
                        Explore Projects
                    </Link>

                </div>

            </div>
        );
    }

    const technologies = project.technologies || [];

    return (
        <main className="min-h-screen bg-[#FFF8FC] pb-12">

            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 md:py-10">

                {/* Back */}
                <Link
                    to="/projects"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-purple-700"
                >
                    <ArrowLeft size={18} />
                    Back to Projects
                </Link>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">

                    <div className="min-w-0">

                        {/* Thumbnail */}
                        <div className="relative flex h-48 items-center justify-center overflow-hidden rounded-2xl bg-purple-100 sm:h-64 md:h-80">

                            {project.thumbnailUrl ? (

                                <img
                                    src={project.thumbnailUrl}
                                    alt={project.projectTitle}
                                    className="h-full w-full object-cover"
                                />

                            ) : (

                                <FolderOpen
                                    size={60}
                                    className="text-purple-400"
                                />

                            )}

                            {project.category && (
                                <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-purple-800">
                                    {project.category}
                                </span>
                            )}

                            {/* Purchased Badge */}
                            {purchasedProject && (
                                <span className="absolute right-4 top-4 rounded-full bg-green-600 px-4 py-2 text-xs font-bold text-white shadow">
                                    Already Purchased
                                </span>
                            )}

                        </div>

                        {/* Project Information */}
                        <section className="mt-6">

                            <h1 className="text-2xl font-extrabold leading-tight text-[#241735] sm:text-3xl md:text-4xl">
                                {project.projectTitle}
                            </h1>

                            <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                                {project.shortDescription || project.description}
                            </p>

                            {project.description && project.shortDescription && (
                                <p className="mt-4 text-sm leading-7 text-gray-600 md:text-base">
                                    {project.description}
                                </p>
                            )}

                            {/* Project Metadata */}
                            <div className="mt-5 flex flex-wrap gap-3">

                                {project.expectedDeliveryDays && (
                                    <span className="flex items-center gap-2 rounded-lg border border-purple-100 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                                        <Clock
                                            size={15}
                                            className="text-purple-600"
                                        />
                                        {project.expectedDeliveryDays} Days
                                    </span>
                                )}

                                {project.difficultyLevel && (
                                    <span className="rounded-lg border border-purple-100 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                                        {project.difficultyLevel}
                                    </span>
                                )}

                                {project.projectType && (
                                    <span className="rounded-lg border border-purple-100 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                                        {project.projectType.replaceAll("_", " ")}
                                    </span>
                                )}

                            </div>

                        </section>

                        {/* Technologies */}
                        {technologies.length > 0 && (

                            <section className="mt-9">

                                <h2 className="text-xl font-bold text-[#241735]">
                                    Technologies Used
                                </h2>

                                <div className="mt-4 flex flex-wrap gap-2">

                                    {technologies.map((tech, index) => (

                                        <span
                                            key={`${tech}-${index}`}
                                            className="flex items-center gap-2 rounded-xl border border-purple-100 bg-white px-3 py-2 text-sm font-semibold text-purple-700"
                                        >
                                            <Code2 size={16} />
                                            {tech}
                                        </span>

                                    ))}

                                </div>

                            </section>

                        )}

                        {/* What's Included */}
                        <section className="mt-9">

                            <h2 className="text-xl font-bold text-[#241735]">
                                What's Included?
                            </h2>

                            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                {[
                                    "Complete project source code",
                                    "Project documentation",
                                    "Project presentation",
                                    "Deployment assistance",
                                    "Technology explanation",
                                    "Project workflow explanation",
                                    "Technical support",
                                    "Live project explanation"
                                ].map((item) => (

                                    <div
                                        key={item}
                                        className="flex items-start gap-3 rounded-xl border border-purple-100 bg-white p-4"
                                    >

                                        <CheckCircle2
                                            size={19}
                                            className="mt-0.5 shrink-0 text-green-500"
                                        />

                                        <span className="text-sm font-medium text-gray-700">
                                            {item}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </section>

                    </div>

                    {/* Purchase / Workspace Card */}
                    <aside className="lg:sticky lg:top-24">

                        <PurchaseCard
                            project={project}
                            purchasedProject={purchasedProject}
                            onBuyNow={handleBuyNow}
                            onWorkspace={handleWorkspace}
                        />

                    </aside>

                </div>

            </div>

        </main>
    );
}


// Purchase Card
function PurchaseCard({
    project,
    purchasedProject,
    onBuyNow,
    onWorkspace
}) {

    const price = Number(project.price || 0);

    const alreadyPurchased = Boolean(purchasedProject);

    return (

        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm sm:p-7">

            {alreadyPurchased ? (

                <>
                    {/* Already Purchased */}
                    <div className="flex items-center gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                            <CheckCircle2 size={26} />
                        </div>

                        <div>
                            <h2 className="text-lg font-extrabold text-gray-900">
                                Project Purchased
                            </h2>

                            <p className="mt-1 text-xs text-green-600">
                                You already own this project.
                            </p>
                        </div>

                    </div>

                    <div className="my-6 rounded-xl border border-green-100 bg-green-50 p-4">

                        <p className="text-sm font-semibold text-green-800">
                            Your project is ready!
                        </p>

                        <p className="mt-1 text-xs leading-5 text-green-700">
                            Access your project resources, milestones
                            and communication through your workspace.
                        </p>

                    </div>

                    <button
                        type="button"
                        onClick={onWorkspace}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-bold text-white transition hover:bg-green-700"
                    >
                        <FolderOpen size={19} />
                        {purchasedProject.workspaceId
                            ? "Go to Workspace"
                            : "View My Projects"}
                        <ArrowRight size={19} />
                    </button>

                </>

            ) : (

                <>
                    {/* Normal Purchase */}
                    <p className="text-sm font-semibold text-gray-500">
                        Project Price
                    </p>

                    <h2 className="mt-2 text-3xl font-extrabold text-purple-700">
                        ₹{price.toLocaleString("en-IN")}
                    </h2>

                    <div className="my-6 space-y-4 border-y border-gray-100 py-5">

                        {project.difficultyLevel && (
                            <div className="flex justify-between gap-3 text-sm">
                                <span className="text-gray-500">
                                    Difficulty
                                </span>

                                <span className="font-bold text-gray-800">
                                    {project.difficultyLevel}
                                </span>
                            </div>
                        )}

                        {project.expectedDeliveryDays && (
                            <div className="flex justify-between gap-3 text-sm">
                                <span className="text-gray-500">
                                    Delivery
                                </span>

                                <span className="font-bold text-gray-800">
                                    {project.expectedDeliveryDays} days
                                </span>
                            </div>
                        )}

                        <div className="flex justify-between gap-3 text-sm">

                            <span className="text-gray-500">
                                Availability
                            </span>

                            <span
                                className={`font-bold ${
                                    project.available
                                        ? "text-green-600"
                                        : "text-red-500"
                                }`}
                            >
                                {project.available
                                    ? "Available"
                                    : "Unavailable"}
                            </span>

                        </div>

                    </div>

                    <button
                        type="button"
                        onClick={onBuyNow}
                        disabled={!project.available}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-4 font-bold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Buy Project
                        <ArrowRight size={19} />
                    </button>

                    <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                        Project assistance and learning support included.
                    </p>

                </>

            )}

        </div>

    );
}

export default ProjectDetails;