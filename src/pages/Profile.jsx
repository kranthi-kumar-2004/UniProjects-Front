import { useEffect, useMemo, useState } from "react";

import {
    User,
    Mail,
    GraduationCap,
    Gift,
    Pencil,
    X,
    Save,
    LoaderCircle,
    CheckCircle2,
    Phone,
    ChevronDown,
    Search,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

// =====================================================
// STATIC COURSE / BRANCH OPTIONS
// Same list as Register.jsx
// =====================================================

const BRANCH_OPTIONS = [
    // Engineering - B.Tech / B.E.
    { group: "Engineering - B.Tech / B.E.", value: "CSE", label: "Computer Science and Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "CSE_AI", label: "Computer Science and Engineering - Artificial Intelligence" },
    { group: "Engineering - B.Tech / B.E.", value: "CSE_DS", label: "Computer Science and Engineering - Data Science" },
    { group: "Engineering - B.Tech / B.E.", value: "AIDS", label: "Artificial Intelligence and Data Science" },
    { group: "Engineering - B.Tech / B.E.", value: "AIML", label: "Artificial Intelligence and Machine Learning" },
    { group: "Engineering - B.Tech / B.E.", value: "CS", label: "Computer Science" },
    { group: "Engineering - B.Tech / B.E.", value: "IT", label: "Information Technology" },
    { group: "Engineering - B.Tech / B.E.", value: "ECE", label: "Electronics and Communication Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "EEE", label: "Electrical and Electronics Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "EIE", label: "Electronics and Instrumentation Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "MECH", label: "Mechanical Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "CIVIL", label: "Civil Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "CHEM", label: "Chemical Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "BIOTECH", label: "Biotechnology" },
    { group: "Engineering - B.Tech / B.E.", value: "AEROSPACE", label: "Aeronautical / Aerospace Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "AUTOMOBILE", label: "Automobile Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "AGRICULTURE", label: "Agricultural Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "BIO_MEDICAL", label: "Biomedical Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "MINING", label: "Mining Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "PETROLEUM", label: "Petroleum Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "FOOD_TECH", label: "Food Technology" },
    { group: "Engineering - B.Tech / B.E.", value: "TEXTILE", label: "Textile Technology" },
    { group: "Engineering - B.Tech / B.E.", value: "METALLURGY", label: "Metallurgical Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "ROBOTICS", label: "Robotics and Automation" },
    { group: "Engineering - B.Tech / B.E.", value: "CYBER_SECURITY", label: "Cyber Security" },
    { group: "Engineering - B.Tech / B.E.", value: "INSTRUMENTATION", label: "Instrumentation Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "ENVIRONMENTAL", label: "Environmental Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "MARINE", label: "Marine Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "NUCLEAR", label: "Nuclear Engineering" },
    { group: "Engineering - B.Tech / B.E.", value: "OTHER_ENGINEERING", label: "Other Engineering Branch" },

    // Diploma / Polytechnic
    { group: "Diploma / Polytechnic", value: "DIPLOMA_CSE", label: "Diploma - Computer Engineering" },
    { group: "Diploma / Polytechnic", value: "DIPLOMA_ECE", label: "Diploma - Electronics and Communication" },
    { group: "Diploma / Polytechnic", value: "DIPLOMA_EEE", label: "Diploma - Electrical and Electronics" },
    { group: "Diploma / Polytechnic", value: "DIPLOMA_MECH", label: "Diploma - Mechanical" },
    { group: "Diploma / Polytechnic", value: "DIPLOMA_CIVIL", label: "Diploma - Civil" },
    { group: "Diploma / Polytechnic", value: "DIPLOMA_AUTOMOBILE", label: "Diploma - Automobile" },
    { group: "Diploma / Polytechnic", value: "DIPLOMA_IT", label: "Diploma - Information Technology" },
    { group: "Diploma / Polytechnic", value: "OTHER_DIPLOMA", label: "Other Diploma Course" },

    // Computer and Science Degrees
    { group: "Computer and Science Degrees", value: "BCA", label: "BCA" },
    { group: "Computer and Science Degrees", value: "BSC", label: "B.Sc" },
    { group: "Computer and Science Degrees", value: "BSC_CS", label: "B.Sc Computer Science" },
    { group: "Computer and Science Degrees", value: "BSC_IT", label: "B.Sc Information Technology" },
    { group: "Computer and Science Degrees", value: "BSC_MATHS", label: "B.Sc Mathematics" },
    { group: "Computer and Science Degrees", value: "BSC_PHYSICS", label: "B.Sc Physics" },
    { group: "Computer and Science Degrees", value: "BSC_CHEMISTRY", label: "B.Sc Chemistry" },
    { group: "Computer and Science Degrees", value: "BSC_BIOLOGY", label: "B.Sc Biology / Life Sciences" },
    { group: "Computer and Science Degrees", value: "BSC_DATA_SCIENCE", label: "B.Sc Data Science" },
    { group: "Computer and Science Degrees", value: "BSC_STATISTICS", label: "B.Sc Statistics" },
    { group: "Computer and Science Degrees", value: "BSC_ELECTRONICS", label: "B.Sc Electronics" },
    { group: "Computer and Science Degrees", value: "BSC_MICROBIOLOGY", label: "B.Sc Microbiology" },
    { group: "Computer and Science Degrees", value: "BSC_BIOTECH", label: "B.Sc Biotechnology" },
    { group: "Computer and Science Degrees", value: "BSC_AGRICULTURE", label: "B.Sc Agriculture" },

    // Commerce and Management
    { group: "Commerce and Management", value: "BCOM", label: "B.Com" },
    { group: "Commerce and Management", value: "BCOM_COMPUTERS", label: "B.Com Computer Applications" },
    { group: "Commerce and Management", value: "BBA", label: "BBA" },
    { group: "Commerce and Management", value: "BBM", label: "BBM" },
    { group: "Commerce and Management", value: "MBA", label: "MBA" },
    { group: "Commerce and Management", value: "MCA", label: "MCA" },
    { group: "Commerce and Management", value: "MCOM", label: "M.Com" },

    // Arts and Humanities
    { group: "Arts and Humanities", value: "BA", label: "BA" },
    { group: "Arts and Humanities", value: "BA_ENGLISH", label: "BA English" },
    { group: "Arts and Humanities", value: "BA_ECONOMICS", label: "BA Economics" },
    { group: "Arts and Humanities", value: "BA_HISTORY", label: "BA History" },
    { group: "Arts and Humanities", value: "BA_POLITICAL_SCIENCE", label: "BA Political Science" },
    { group: "Arts and Humanities", value: "BSW", label: "Bachelor of Social Work" },

    // Medical and Health Sciences
    { group: "Medical and Health Sciences", value: "MBBS", label: "MBBS" },
    { group: "Medical and Health Sciences", value: "BDS", label: "BDS - Dental Surgery" },
    { group: "Medical and Health Sciences", value: "BPHARM", label: "B.Pharmacy" },
    { group: "Medical and Health Sciences", value: "PHARM_D", label: "Pharm.D" },
    { group: "Medical and Health Sciences", value: "BPT", label: "Bachelor of Physiotherapy" },
    { group: "Medical and Health Sciences", value: "BSC_NURSING", label: "B.Sc Nursing" },
    { group: "Medical and Health Sciences", value: "GNM", label: "General Nursing and Midwifery" },
    { group: "Medical and Health Sciences", value: "ALLIED_HEALTH", label: "Allied Health Sciences" },

    // Law, Education and Other Courses
    { group: "Law, Education and Other Courses", value: "LLB", label: "LL.B" },
    { group: "Law, Education and Other Courses", value: "BA_LLB", label: "BA LL.B" },
    { group: "Law, Education and Other Courses", value: "BBA_LLB", label: "BBA LL.B" },
    { group: "Law, Education and Other Courses", value: "BED", label: "B.Ed" },
    { group: "Law, Education and Other Courses", value: "BARCH", label: "B.Arch" },
    { group: "Law, Education and Other Courses", value: "BHM", label: "Bachelor of Hotel Management" },
    { group: "Law, Education and Other Courses", value: "OTHER", label: "Other Course" },
];

// =====================================================
// HELPER COMPONENT
// =====================================================

function ProfileField({ icon, label, value }) {
    return (
        <div className="min-w-0">
            <p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide text-gray-400">
                {icon}
                {label}
            </p>

            <p className="break-words text-sm font-semibold text-gray-800 sm:text-base">
                {value || "Not provided"}
            </p>
        </div>
    );
}

// =====================================================
// PROFILE COMPONENT
// =====================================================

function Profile() {
    const { user } = useAuth();

    const [copied, setCopied] = useState(false);
    const [editing, setEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const [saveError, setSaveError] = useState("");
    const [saveSuccess, setSaveSuccess] = useState(false);

    const [loadingProfile, setLoadingProfile] = useState(true);
    const [profileError, setProfileError] = useState("");

    const [profile, setProfile] = useState(null);

    // College data
    const [collegeDirectory, setCollegeDirectory] = useState([]);
    const [collegeLoading, setCollegeLoading] = useState(true);

    const [collegeSearch, setCollegeSearch] = useState("");
    const [collegeDropdownOpen, setCollegeDropdownOpen] = useState(false);
    const [customCollege, setCustomCollege] = useState(false);

    // Course data
    const [branchSearch, setBranchSearch] = useState("");
    const [branchDropdownOpen, setBranchDropdownOpen] = useState(false);

    // Form
    const [form, setForm] = useState({
        fullName: "",
        collegeName: "",
        branch: "",
        mobileNumber: "",
    });

    const inputClass =
        "mt-2 min-h-12 w-full min-w-0 rounded-xl border border-purple-100 bg-white px-4 py-3 text-base font-normal outline-none transition focus:border-purple-400 focus:ring-2 focus:ring-purple-100";

    // =================================================
    // NORMALIZE MOBILE NUMBER
    // =================================================

    function normalizeMobile(value) {
        if (!value) return "";

        return String(value)
            .replace(/^\+91/, "")
            .replace(/\D/g, "")
            .slice(0, 10);
    }

    // =================================================
    // LOAD PROFILE
    // =================================================

    useEffect(() => {
        let cancelled = false;

        const fetchProfile = async () => {
            try {
                setLoadingProfile(true);
                setProfileError("");

                const response = await api.get("/users/profile");

                if (cancelled) return;

                const data = response.data;

                const fetchedProfile = {
                    ...data,
                    collegeName: data.collegeName ?? data.college ?? "",
                    mobileNumber: normalizeMobile(data.mobileNumber),
                };

                setProfile(fetchedProfile);

                setForm({
                    fullName: fetchedProfile.fullName || "",
                    collegeName: fetchedProfile.collegeName || "",
                    branch: fetchedProfile.branch || "",
                    mobileNumber: fetchedProfile.mobileNumber || "",
                });

                setCollegeSearch(fetchedProfile.collegeName || "");

                const selectedBranch = BRANCH_OPTIONS.find(
                    item => item.value === fetchedProfile.branch
                );

                setBranchSearch(
                    selectedBranch?.label || fetchedProfile.branch || ""
                );

            } catch (err) {
                if (!cancelled) {
                    setProfileError(
                        err.response?.data?.message ||
                        "Unable to load your profile. Please try again."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoadingProfile(false);
                }
            }
        };

        fetchProfile();

        return () => {
            cancelled = true;
        };
    }, []);

    // =================================================
    // LOAD COLLEGE DIRECTORY
    // Same JSON file as Register.jsx
    // =================================================

    useEffect(() => {
        let active = true;

        const loadColleges = async () => {
            try {
                const response = await fetch(
                    "/data/andhra-pradesh-colleges.json"
                );

                if (!response.ok) {
                    throw new Error("Unable to load college directory.");
                }

                const data = await response.json();

                const colleges = Array.isArray(data)
                    ? data
                    : data.colleges || [];

                if (active) {
                    setCollegeDirectory(colleges);
                }

            } catch (err) {
                console.error("College loading failed:", err);
            } finally {
                if (active) {
                    setCollegeLoading(false);
                }
            }
        };

        loadColleges();

        return () => {
            active = false;
        };
    }, []);

    // =================================================
    // FILTER COLLEGES
    // =================================================

    const filteredColleges = useMemo(() => {
        const query = collegeSearch.trim().toLowerCase();

        return collegeDirectory.filter(college => {
            const name =
                typeof college === "string"
                    ? college
                    : college.collegeName ||
                      college.name ||
                      college.instituteName ||
                      "";

            const town =
                typeof college === "string"
                    ? ""
                    : college.town || college.city || "";

            const district =
                typeof college === "string"
                    ? ""
                    : college.district || "";

            return (
                name.toLowerCase().includes(query) ||
                town.toLowerCase().includes(query) ||
                district.toLowerCase().includes(query)
            );
        });
    }, [collegeDirectory, collegeSearch]);

    // =================================================
    // FILTER COURSES
    // =================================================

    const filteredBranches = useMemo(() => {
        const query = branchSearch.trim().toLowerCase();

        return BRANCH_OPTIONS.filter(item =>
            `${item.label} ${item.group} ${item.value}`
                .toLowerCase()
                .includes(query)
        );
    }, [branchSearch]);

    // =================================================
    // SELECT COLLEGE
    // =================================================

    const selectCollege = (college) => {
        const name =
            typeof college === "string"
                ? college
                : college.collegeName ||
                  college.name ||
                  college.instituteName ||
                  "";

        setForm(prev => ({
            ...prev,
            collegeName: name,
        }));

        setCollegeSearch(name);
        setCollegeDropdownOpen(false);
        setCustomCollege(false);
    };

    // =================================================
    // SELECT BRANCH
    // =================================================

    const selectBranch = (branch) => {
        setForm(prev => ({
            ...prev,
            branch: branch.value,
        }));

        setBranchSearch(branch.label);
        setBranchDropdownOpen(false);
    };

    // =================================================
    // UPDATE NAME
    // =================================================

    const updateName = (e) => {
        setForm(prev => ({
            ...prev,
            fullName: e.target.value,
        }));
    };

    // =================================================
    // UPDATE MOBILE
    // =================================================

    const updateMobile = (e) => {
        const digits = e.target.value
            .replace(/\D/g, "")
            .slice(0, 10);

        setForm(prev => ({
            ...prev,
            mobileNumber: digits,
        }));
    };

    // =================================================
    // CANCEL EDIT
    // =================================================

    const handleCancel = () => {
        setForm({
            fullName: profile?.fullName || "",
            collegeName: profile?.collegeName || "",
            branch: profile?.branch || "",
            mobileNumber: normalizeMobile(profile?.mobileNumber),
        });

        setCollegeSearch(profile?.collegeName || "");

        const selectedBranch = BRANCH_OPTIONS.find(
            item => item.value === profile?.branch
        );

        setBranchSearch(
            selectedBranch?.label || profile?.branch || ""
        );

        setCustomCollege(false);
        setCollegeDropdownOpen(false);
        setBranchDropdownOpen(false);

        setSaveError("");
        setEditing(false);
    };

    // =================================================
    // SAVE PROFILE
    // =================================================

    const handleSave = async (e) => {
        e.preventDefault();

        setSaveError("");
        setSaveSuccess(false);

        if (!form.fullName.trim()) {
            setSaveError("Please enter your full name.");
            return;
        }

        if (!form.collegeName.trim()) {
            setSaveError("Please select or enter your college.");
            return;
        }

        if (!form.branch) {
            setSaveError("Please select your course or branch.");
            return;
        }

        if (!/^[6-9]\d{9}$/.test(form.mobileNumber)) {
            setSaveError("Please enter a valid 10-digit mobile number.");
            return;
        }

        setSaving(true);

        try {
            const response = await api.put("/users/profile", {
                fullName: form.fullName.trim(),
                collegeName: form.collegeName.trim(),
                branch: form.branch,
                mobileNumber: form.mobileNumber,
            });

            const data = response.data;

            const updatedProfile = {
                ...data,
                collegeName: data.collegeName ?? form.collegeName.trim(),
                mobileNumber: normalizeMobile(
                    data.mobileNumber ?? form.mobileNumber
                ),
            };

            setProfile(updatedProfile);

            setForm({
                fullName: updatedProfile.fullName || "",
                collegeName: updatedProfile.collegeName || "",
                branch: updatedProfile.branch || "",
                mobileNumber: updatedProfile.mobileNumber || "",
            });

            setCollegeSearch(updatedProfile.collegeName || "");

            const selectedBranch = BRANCH_OPTIONS.find(
                item => item.value === updatedProfile.branch
            );

            setBranchSearch(
                selectedBranch?.label || updatedProfile.branch || ""
            );

            setEditing(false);
            setSaveSuccess(true);

        } catch (err) {
            setSaveError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                "Unable to update your profile. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // =================================================
    // COPY REFERRAL CODE
    // =================================================

    const copyReferralCode = async () => {
        const code = profile?.referralCode || user?.referralCode;

        if (!code) return;

        try {
            await navigator.clipboard.writeText(code);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch {
            setCopied(false);
        }
    };

    // =================================================
    // LOADING
    // =================================================

    if (!user) return null;

    if (loadingProfile) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center bg-[#FFF4FA] px-4">
                <div className="flex items-center gap-3 text-sm font-medium text-purple-700">
                    <LoaderCircle size={22} className="animate-spin" />
                    Loading profile...
                </div>
            </main>
        );
    }

    // =================================================
    // ERROR
    // =================================================

    if (profileError && !profile) {
        return (
            <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-[#FFF4FA] px-4 text-center">
                <p className="text-sm text-red-600">
                    {profileError}
                </p>

                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="rounded-xl bg-purple-700 px-5 py-3 text-sm font-semibold text-white"
                >
                    Try Again
                </button>
            </main>
        );
    }

    const displayProfile = profile || user;

    const selectedBranch = BRANCH_OPTIONS.find(
        item => item.value === displayProfile.branch
    );

    // =================================================
    // UI
    // =================================================

    return (
        <main className="min-h-screen overflow-x-hidden bg-[#FFF4FA] px-3 py-6 sm:px-5 sm:py-10">

            <div className="mx-auto w-full max-w-5xl">

                {/* PAGE HEADER */}

                <header className="mb-6 sm:mb-8">
                    <h1 className="text-2xl font-bold text-[#241735] sm:text-4xl">
                        My Profile
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage your personal and educational information.
                    </p>
                </header>

                <div className="space-y-5">

                    {/* PROFILE HEADER */}

                    <section className="flex min-w-0 items-center gap-4 rounded-2xl bg-white p-5 shadow-sm sm:gap-7 sm:rounded-3xl sm:p-8">

                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-purple-100 sm:h-24 sm:w-24">
                            <User size={42} className="text-purple-700" />
                        </div>

                        <div className="min-w-0 flex-1">

                            <h2 className="break-words text-lg font-extrabold text-gray-900 sm:text-2xl">
                                {displayProfile.fullName || "Student"}
                            </h2>

                            <p className="mt-2 flex min-w-0 items-center gap-2 break-all text-xs text-gray-600 sm:text-sm">
                                <Mail size={15} className="shrink-0 text-purple-700" />
                                {displayProfile.email || user.email}
                            </p>

                            <span className="mt-3 inline-flex rounded-full bg-purple-50 px-3 py-1.5 text-xs font-semibold capitalize text-purple-700">
                                {displayProfile.role || user.role || "Student"}
                            </span>

                        </div>

                    </section>

                    {/* PERSONAL INFORMATION */}

                    <section className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:rounded-3xl sm:p-7">

                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-7">

                            <div>
                                <h2 className="text-lg font-bold text-gray-900 sm:text-xl">
                                    Personal Information
                                </h2>

                                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                    Update your account and education details.
                                </p>
                            </div>

                            {!editing && (
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSaveSuccess(false);
                                        setEditing(true);
                                    }}
                                    className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-purple-100 px-4 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-50"
                                >
                                    <Pencil size={16} />
                                    Edit Profile
                                </button>
                            )}

                        </div>

                        {editing ? (

                            <form onSubmit={handleSave} className="space-y-5">

                                {/* FULL NAME */}

                                <label className="block text-sm font-semibold text-gray-700">
                                    Full Name

                                    <input
                                        type="text"
                                        value={form.fullName}
                                        onChange={updateName}
                                        maxLength={100}
                                        required
                                        autoComplete="name"
                                        placeholder="Enter your full name"
                                        className={inputClass}
                                    />
                                </label>

                                {/* EMAIL */}

                                <label className="block text-sm font-semibold text-gray-700">
                                    Email Address

                                    <input
                                        type="email"
                                        value={displayProfile.email || ""}
                                        readOnly
                                        className={`${inputClass} cursor-not-allowed bg-gray-100`}
                                    />

                                    <span className="mt-1 block text-xs font-normal text-gray-400">
                                        Email cannot be changed here.
                                    </span>
                                </label>

                                {/* MOBILE NUMBER */}

                                <label className="block text-sm font-semibold text-gray-700">
                                    Mobile Number

                                    <div className="mt-2 flex min-h-12 overflow-hidden rounded-xl border border-purple-100 focus-within:border-purple-400 focus-within:ring-2 focus-within:ring-purple-100">

                                        <span className="flex items-center border-r border-purple-100 bg-gray-50 px-4 text-sm font-semibold text-gray-700">
                                            +91
                                        </span>

                                        <input
                                            type="tel"
                                            inputMode="numeric"
                                            autoComplete="tel-national"
                                            value={form.mobileNumber}
                                            onChange={updateMobile}
                                            maxLength={10}
                                            placeholder="Enter 10-digit number"
                                            required
                                            className="min-w-0 flex-1 bg-white px-4 py-3 text-base font-normal outline-none"
                                        />

                                    </div>

                                    <span className="mt-1 block text-xs font-normal text-gray-400">
                                        Enter a valid 10-digit Indian mobile number.
                                    </span>
                                </label>

                                {/* COLLEGE */}

                                <div className="relative">

                                    <label className="block text-sm font-semibold text-gray-700">
                                        College Name
                                    </label>

                                    {!customCollege ? (

                                        <>
                                            <div className="relative">

                                                <Search
                                                    size={17}
                                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                                />

                                                <input
                                                    type="text"
                                                    value={collegeSearch}
                                                    onChange={e => {
                                                        setCollegeSearch(e.target.value);
                                                        setCollegeDropdownOpen(true);

                                                        setForm(prev => ({
                                                            ...prev,
                                                            collegeName: "",
                                                        }));
                                                    }}
                                                    onFocus={() => setCollegeDropdownOpen(true)}
                                                    placeholder="Search college, town or district"
                                                    autoComplete="off"
                                                    className={`${inputClass} pl-11`}
                                                />

                                                <ChevronDown
                                                    size={18}
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                                />

                                            </div>

                                            {collegeDropdownOpen && (

                                                <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-purple-100 bg-white p-2 shadow-xl">

                                                    {collegeLoading ? (

                                                        <p className="p-3 text-sm text-gray-500">
                                                            Loading colleges...
                                                        </p>

                                                    ) : filteredColleges.length > 0 ? (

                                                        filteredColleges.map((college, index) => {

                                                            const name =
                                                                typeof college === "string"
                                                                    ? college
                                                                    : college.collegeName ||
                                                                      college.name ||
                                                                      college.instituteName ||
                                                                      "";

                                                            const location =
                                                                typeof college === "string"
                                                                    ? ""
                                                                    : [
                                                                        college.town || college.city,
                                                                        college.district,
                                                                    ].filter(Boolean).join(" • ");

                                                            return (
                                                                <button
                                                                    key={
                                                                        college.id ||
                                                                        college.collegeCode ||
                                                                        `${name}-${index}`
                                                                    }
                                                                    type="button"
                                                                    onMouseDown={e => e.preventDefault()}
                                                                    onClick={() => selectCollege(college)}
                                                                    className="w-full rounded-lg px-3 py-3 text-left transition hover:bg-purple-50"
                                                                >

                                                                    <span className="block text-sm font-medium text-gray-800">
                                                                        {name}
                                                                    </span>

                                                                    {location && (
                                                                        <span className="mt-1 block text-xs text-gray-500">
                                                                            {location}
                                                                        </span>
                                                                    )}

                                                                </button>
                                                            );
                                                        })

                                                    ) : (

                                                        <p className="p-3 text-sm text-gray-500">
                                                            No matching colleges found.
                                                        </p>

                                                    )}

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setCustomCollege(true);

                                                            setForm(prev => ({
                                                                ...prev,
                                                                collegeName: collegeSearch.trim(),
                                                            }));

                                                            setCollegeDropdownOpen(false);
                                                        }}
                                                        className="w-full border-t border-gray-100 px-3 py-3 text-left text-sm font-semibold text-purple-700 hover:bg-purple-50"
                                                    >
                                                        Can't find your college? Enter manually
                                                    </button>

                                                </div>
                                            )}

                                        </>

                                    ) : (

                                        <>

                                            <input
                                                type="text"
                                                value={form.collegeName}
                                                onChange={e => {
                                                    setForm(prev => ({
                                                        ...prev,
                                                        collegeName: e.target.value,
                                                    }));
                                                }}
                                                maxLength={200}
                                                required
                                                placeholder="Enter college name"
                                                className={inputClass}
                                            />

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setCustomCollege(false);
                                                    setCollegeSearch(form.collegeName);
                                                    setCollegeDropdownOpen(true);
                                                }}
                                                className="mt-2 text-xs font-semibold text-purple-700 hover:underline"
                                            >
                                                Choose from college list
                                            </button>

                                        </>

                                    )}

                                </div>

                                {/* COURSE / BRANCH */}

                                <div className="relative">

                                    <label className="block text-sm font-semibold text-gray-700">
                                        Course / Branch
                                    </label>

                                    <div className="relative">

                                        <Search
                                            size={17}
                                            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            type="text"
                                            value={branchSearch}
                                            onChange={e => {
                                                setBranchSearch(e.target.value);
                                                setBranchDropdownOpen(true);

                                                setForm(prev => ({
                                                    ...prev,
                                                    branch: "",
                                                }));
                                            }}
                                            onFocus={() => setBranchDropdownOpen(true)}
                                            placeholder="Search your course or branch"
                                            autoComplete="off"
                                            className={`${inputClass} pl-11`}
                                        />

                                        <ChevronDown
                                            size={18}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                    </div>

                                    {branchDropdownOpen && (

                                        <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-64 overflow-y-auto rounded-xl border border-purple-100 bg-white p-2 shadow-xl">

                                            {filteredBranches.length > 0 ? (

                                                filteredBranches.map(branch => (

                                                    <button
                                                        key={branch.value}
                                                        type="button"
                                                        onMouseDown={e => e.preventDefault()}
                                                        onClick={() => selectBranch(branch)}
                                                        className="w-full rounded-lg px-3 py-3 text-left transition hover:bg-purple-50"
                                                    >

                                                        <span className="block text-sm font-medium text-gray-800">
                                                            {branch.label}
                                                        </span>

                                                        <span className="mt-1 block text-xs text-gray-500">
                                                            {branch.group}
                                                        </span>

                                                    </button>

                                                ))

                                            ) : (

                                                <p className="p-3 text-sm text-gray-500">
                                                    No matching course found.
                                                </p>

                                            )}

                                        </div>

                                    )}

                                </div>

                                {/* ERROR MESSAGE */}

                                {saveError && (
                                    <p
                                        role="alert"
                                        className="rounded-xl border border-red-100 bg-red-50 px-3 py-3 text-sm text-red-700"
                                    >
                                        {saveError}
                                    </p>
                                )}

                                {/* ACTION BUTTONS */}

                                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                                    <button
                                        type="button"
                                        onClick={handleCancel}
                                        disabled={saving}
                                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                                    >
                                        <X size={17} />
                                        Cancel
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#54218A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#7135AD] disabled:opacity-60"
                                    >
                                        {saving ? (
                                            <LoaderCircle size={17} className="animate-spin" />
                                        ) : (
                                            <Save size={17} />
                                        )}

                                        {saving ? "Saving..." : "Save Changes"}
                                    </button>

                                </div>

                            </form>

                        ) : (

                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                                <ProfileField
                                    icon={<User size={20} />}
                                    label="FULL NAME"
                                    value={displayProfile.fullName}
                                />

                                <ProfileField
                                    icon={<Mail size={20} />}
                                    label="EMAIL ADDRESS"
                                    value={displayProfile.email}
                                />

                                <ProfileField
                                    icon={<Phone size={20} />}
                                    label="MOBILE NUMBER"
                                    value={
                                        displayProfile.mobileNumber
                                            ? `+91 ${normalizeMobile(displayProfile.mobileNumber)}`
                                            : "Not provided"
                                    }
                                />

                                <ProfileField
                                    icon={<GraduationCap size={21} />}
                                    label="COLLEGE"
                                    value={displayProfile.collegeName}
                                />

                                <ProfileField
                                    icon={<GraduationCap size={21} />}
                                    label="COURSE / BRANCH"
                                    value={
                                        selectedBranch?.label ||
                                        displayProfile.branch
                                    }
                                />

                                {saveSuccess && (
                                    <p className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-3 text-sm text-green-700 sm:col-span-2">
                                        <CheckCircle2 size={18} />
                                        Profile updated successfully.
                                    </p>
                                )}

                            </div>

                        )}

                    </section>

                    {/* REFERRAL SECTION */}

                    <section className="rounded-2xl bg-gradient-to-br from-[#54218A] to-[#8B42C5] p-5 text-white shadow-sm sm:rounded-3xl sm:p-7">

                        <div className="flex items-center gap-3">
                            <Gift size={27} />

                            <h2 className="text-lg font-bold sm:text-xl">
                                Refer & Earn
                            </h2>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-purple-100">
                            Invite your friends to UniProjects using your referral code.
                        </p>

                        <div className="mt-5 rounded-xl bg-white/15 p-4">

                            <p className="text-xs font-medium text-purple-100">
                                YOUR REFERRAL CODE
                            </p>

                            <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                                <p className="break-all text-lg font-bold tracking-widest sm:text-xl">
                                    {displayProfile.referralCode || "Not available"}
                                </p>

                                <button
                                    type="button"
                                    onClick={copyReferralCode}
                                    disabled={!displayProfile.referralCode}
                                    className="min-h-10 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-purple-800 transition hover:bg-purple-50 disabled:opacity-60"
                                >
                                    {copied ? "Copied!" : "Copy Code"}
                                </button>

                            </div>

                        </div>

                    </section>

                </div>

            </div>

        </main>
    );
}

export default Profile;