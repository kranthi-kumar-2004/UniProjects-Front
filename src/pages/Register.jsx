import { useEffect, useRef, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import {
  GraduationCap,
  Eye,
  EyeOff,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import {
  initializeGoogle,
  renderGoogleButton,
} from "../services/googleAuth";


const BRANCH_OPTIONS = [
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

  { group: "Diploma / Polytechnic", value: "DIPLOMA_CSE", label: "Diploma - Computer Engineering" },
  { group: "Diploma / Polytechnic", value: "DIPLOMA_ECE", label: "Diploma - Electronics and Communication" },
  { group: "Diploma / Polytechnic", value: "DIPLOMA_EEE", label: "Diploma - Electrical and Electronics" },
  { group: "Diploma / Polytechnic", value: "DIPLOMA_MECH", label: "Diploma - Mechanical" },
  { group: "Diploma / Polytechnic", value: "DIPLOMA_CIVIL", label: "Diploma - Civil" },
  { group: "Diploma / Polytechnic", value: "DIPLOMA_AUTOMOBILE", label: "Diploma - Automobile" },
  { group: "Diploma / Polytechnic", value: "DIPLOMA_IT", label: "Diploma - Information Technology" },
  { group: "Diploma / Polytechnic", value: "OTHER_DIPLOMA", label: "Other Diploma Course" },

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

  { group: "Commerce and Management", value: "BCOM", label: "B.Com" },
  { group: "Commerce and Management", value: "BCOM_COMPUTERS", label: "B.Com Computer Applications" },
  { group: "Commerce and Management", value: "BBA", label: "BBA" },
  { group: "Commerce and Management", value: "BBM", label: "BBM" },
  { group: "Commerce and Management", value: "MBA", label: "MBA" },
  { group: "Commerce and Management", value: "MCA", label: "MCA" },
  { group: "Commerce and Management", value: "MCOM", label: "M.Com" },

  { group: "Arts and Humanities", value: "BA", label: "BA" },
  { group: "Arts and Humanities", value: "BA_ENGLISH", label: "BA English" },
  { group: "Arts and Humanities", value: "BA_ECONOMICS", label: "BA Economics" },
  { group: "Arts and Humanities", value: "BA_HISTORY", label: "BA History" },
  { group: "Arts and Humanities", value: "BA_POLITICAL_SCIENCE", label: "BA Political Science" },
  { group: "Arts and Humanities", value: "BSW", label: "Bachelor of Social Work" },

  { group: "Medical and Health Sciences", value: "MBBS", label: "MBBS" },
  { group: "Medical and Health Sciences", value: "BDS", label: "BDS - Dental Surgery" },
  { group: "Medical and Health Sciences", value: "BPHARM", label: "B.Pharmacy" },
  { group: "Medical and Health Sciences", value: "PHARM_D", label: "Pharm.D" },
  { group: "Medical and Health Sciences", value: "BPT", label: "Bachelor of Physiotherapy" },
  { group: "Medical and Health Sciences", value: "BSC_NURSING", label: "B.Sc Nursing" },
  { group: "Medical and Health Sciences", value: "GNM", label: "General Nursing and Midwifery" },
  { group: "Medical and Health Sciences", value: "ALLIED_HEALTH", label: "Allied Health Sciences" },

  { group: "Law, Education and Other Courses", value: "LLB", label: "LL.B" },
  { group: "Law, Education and Other Courses", value: "BA_LLB", label: "BA LL.B" },
  { group: "Law, Education and Other Courses", value: "BBA_LLB", label: "BBA LL.B" },
  { group: "Law, Education and Other Courses", value: "BED", label: "B.Ed" },
  { group: "Law, Education and Other Courses", value: "BARCH", label: "B.Arch" },
  { group: "Law, Education and Other Courses", value: "BHM", label: "Bachelor of Hotel Management" },
  { group: "Law, Education and Other Courses", value: "OTHER", label: "Other Course" },
];

function Register() {
  const { register, googleRegister, googleLogin, loading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const googleButtonRef = useRef(null);
  const googleCallbackRef = useRef(null);

  const urlReferralCode = searchParams.get("ref") || "";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");

  const [isGoogleSignup, setIsGoogleSignup] = useState(false);
  const [googleCredential, setGoogleCredential] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const [referralUser, setReferralUser] = useState(null);
  const [referralLoading, setReferralLoading] = useState(false);
  const [referralError, setReferralError] = useState("");

  // Searchable Andhra Pradesh engineering and degree college selector.
  const [collegeSearch, setCollegeSearch] = useState("");
  const [collegeDirectory, setCollegeDirectory] = useState([]);
  const [collegeOptions, setCollegeOptions] = useState([]);
  const [collegeLoading, setCollegeLoading] = useState(true);
  const [collegeDropdownOpen, setCollegeDropdownOpen] = useState(false);
  const [customCollege, setCustomCollege] = useState(false);

  // Searchable course / branch selector.
  const [branchSearch, setBranchSearch] = useState("");
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false);
  const [branchOptions, setBranchOptions] = useState(BRANCH_OPTIONS);

  const [formData, setFormData] = useState({
    fullName: "",
    collegeName: "",
    email: "",
    branch: "",
    mobileNumber: "",
    password: "",
    confirmPassword: "",
    referralCode: urlReferralCode.trim().toUpperCase(),
  });

  // Receive Google details from the Login page.
  useEffect(() => {
    const googleData = location.state;

    if (
      !googleData?.googleCredential ||
      !googleData?.googleProfile
    ) {
      return;
    }

    setGoogleCredential(googleData.googleCredential);
    setIsGoogleSignup(true);

    setFormData((prev) => ({
      ...prev,
      fullName: googleData.googleProfile.fullName || "",
      email: googleData.googleProfile.email || "",
    }));

    // Clear temporary router state after reading it.
    navigate(
      location.pathname + location.search,
      {
        replace: true,
        state: null,
      }
    );
  }, [
    location.state,
    location.pathname,
    location.search,
    navigate,
  ]);

  // Decode Google token for profile prefill only.
  // Backend independently verifies the token.
  const decodeGoogleProfile = (credential) => {
    try {
      const payload = credential.split(".")[1];

      const base64 = payload
        .replace(/-/g, "+")
        .replace(/_/g, "/");

      const decoded = atob(base64);

      const bytes = Uint8Array.from(
        decoded,
        (character) => character.charCodeAt(0)
      );

      return JSON.parse(
        new TextDecoder().decode(bytes)
      );
    } catch {
      throw new Error(
        "Unable to read Google account details."
      );
    }
  };

  // Input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        name === "referralCode"
          ? value.toUpperCase()
          : value,
    }));

    setError("");
  };

  // Google callback:
  // 1. Check whether this Google account already exists.
  // 2. If it exists, googleLogin returns a JWT and AuthContext saves it.
  // 3. If the backend returns 404, show the new-user registration form.
  const handleGoogleResponse = async (response) => {
    try {
      setError("");
      setGoogleLoading(true);

      if (!response?.credential) {
        throw new Error("Google authentication failed.");
      }

      const profile = decodeGoogleProfile(response.credential);

      if (!profile.email || profile.email_verified !== true) {
        throw new Error(
          "Please use a verified Google email address."
        );
      }

      try {
        // Existing Google account: log in immediately.
        await googleLogin(response.credential);
        navigate("/dashboard", { replace: true });
        return;
      } catch (loginError) {
        // A 404 means no account was found, so continue registration.
        if (loginError.response?.status !== 404) {
          throw loginError;
        }
      }

      // New Google account: collect the remaining details.
      setGoogleCredential(response.credential);
      setIsGoogleSignup(true);

      setFormData((prev) => ({
        ...prev,
        fullName: profile.name || prev.fullName,
        email: profile.email || prev.email,
      }));
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.detail ||
          err.message ||
          "Google authentication failed."
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  // Keep latest callback available.
  useEffect(() => {
    googleCallbackRef.current = handleGoogleResponse;
  });

  // Google initialization through shared service.
  // Re-run whenever the Google section is mounted again. This fixes the
  // button disappearing after switching from Google signup back to normal signup.
  useEffect(() => {
    let cancelled = false;
    let interval;

    const setupGoogle = () => {
      if (cancelled || !googleButtonRef.current) {
        return false;
      }

      try {
        const ready = initializeGoogle((response) => {
          googleCallbackRef.current?.(response);
        });

        if (!ready) {
          return false;
        }

        googleButtonRef.current.innerHTML = "";
        renderGoogleButton(googleButtonRef.current);

        return true;
      } catch (err) {
        setError(err.message);
        return true;
      }
    };

    if (!setupGoogle()) {
      interval = window.setInterval(() => {
        if (setupGoogle()) {
          window.clearInterval(interval);
        }
      }, 200);
    }

    return () => {
      cancelled = true;

      if (interval) {
        window.clearInterval(interval);
      }
    };
  }, [isGoogleSignup]);

  // Filter the branch catalogue locally as the user types.
  useEffect(() => {
    const query = branchSearch.trim().toLowerCase();
    setBranchOptions(
      BRANCH_OPTIONS.filter((branch) =>
        `${branch.label} ${branch.group} ${branch.value}`
          .toLowerCase()
          .includes(query)
      )
    );
  }, [branchSearch]);

  const selectBranch = (branch) => {
    setFormData((prev) => ({ ...prev, branch: branch.value }));
    setBranchSearch(branch.label);
    setBranchDropdownOpen(false);
    setError("");
  };

  // Load the complete Andhra Pradesh college directory only once.
  // Store the file at: public/data/andhra-pradesh-colleges.json
  useEffect(() => {
    let active = true;

    const loadColleges = async () => {
      try {
        const response = await fetch("/data/andhra-pradesh-colleges.json");
        if (!response.ok) {
          throw new Error("Unable to load the college directory.");
        }

        const data = await response.json();
        const colleges = Array.isArray(data) ? data : data.colleges || [];
        if (active) setCollegeDirectory(colleges);
      } catch (err) {
        console.error("College directory loading failed:", err);
        if (active) setCollegeDirectory([]);
      } finally {
        if (active) setCollegeLoading(false);
      }
    };

    loadColleges();
    return () => { active = false; };
  }, []);

  // Filter the already-loaded list locally. No API request is made while typing.
  useEffect(() => {
    const query = collegeSearch.trim().toLowerCase();

    if (customCollege) {
      setCollegeOptions([]);
      return;
    }

    const filtered = collegeDirectory
      .filter((college) => {
        const name = (college.collegeName || college.name || college.instituteName || "").toLowerCase();
        const town = (college.town || college.city || "").toLowerCase();
        const district = (college.district || "").toLowerCase();
        return (
          name.includes(query) ||
          town.includes(query) ||
          district.includes(query)
        );
      });

    setCollegeOptions(filtered);
  }, [collegeSearch, collegeDirectory, customCollege]);

  const selectCollege = (college) => {
    const name =
      typeof college === "string"
        ? college
        : college.collegeName || college.name || college.instituteName || "";

    setFormData((prev) => ({ ...prev, collegeName: name }));
    setCollegeSearch(name);
    setCollegeDropdownOpen(false);
    setCustomCollege(false);
    setError("");
  };

  const enableCustomCollege = () => {
    setCustomCollege(true);
    setFormData((prev) => ({ ...prev, collegeName: collegeSearch.trim() }));
    setCollegeDropdownOpen(false);
  };

  // Verify referral code only when it has exactly 10 characters
useEffect(() => {
    const code = formData.referralCode.trim();

    setReferralUser(null);
    setReferralError("");

    // Don't call API until 10 characters are entered
    if (code.length !== 10) {
        setReferralLoading(false);
        return;
    }

    let isCurrent = true;

    const timer = setTimeout(async () => {
        try {
            setReferralLoading(true);

            const response = await api.get(
                `/auth/referral/${encodeURIComponent(code)}`
            );

            if (!isCurrent) return;

            if (response.data.valid) {
                setReferralUser(response.data.fullName);
                setReferralError("");
            } else {
                setReferralError(
                    response.data.message || "Invalid referral code"
                );
            }

        } catch (err) {
            if (!isCurrent) return;

            setReferralError(
                err.response?.data?.message ||
                "Unable to verify referral code"
            );

        } finally {
            if (isCurrent) {
                setReferralLoading(false);
            }
        }
    }, 500);

    return () => {
        isCurrent = false;
        clearTimeout(timer);
    };

}, [formData.referralCode]);

  // Submit registration
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!isGoogleSignup && formData.password !== formData.confirmPassword) {
      return;
    }

    if (referralLoading) {
      setError(
        "Please wait while we verify your referral code."
      );
      return;
    }

    if (!formData.collegeName.trim()) {
      setError("Please select your college or enter its name manually.");
      return;
    }

    if (!formData.branch) {
      setError("Please select your course or branch from the list.");
      return;
    }

    if (!/^\+91[6-9]\d{9}$/.test(formData.mobileNumber)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    if (
      formData.referralCode.trim() &&
      !referralUser
    ) {
      setError("Please enter a valid referral code.");
      return;
    }

    try {
      const data = {
    fullName: formData.fullName.trim(),
    collegeName: formData.collegeName.trim(),
    email: formData.email.trim(),
    branch: formData.branch,

    // Remove +91 before sending to Spring Boot
    mobileNumber: formData.mobileNumber
        .trim()
        .replace(/^\+91/, ""),

    referralCode: formData.referralCode.trim() || null,
};

      if (isGoogleSignup) {
        if (!googleCredential) {
          setError(
            "Please authenticate with Google again."
          );
          return;
        }

        await googleRegister({
          credential: googleCredential,
          ...data,
        });
      } else {
        await register({
          ...data,
          password: formData.password,
        });
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
    console.error("Google Registration Error:", err);

    console.error("Status:", err.response?.status);
    console.error("Response:", err.response?.data);

    setError(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        err.response?.data?.error ||
        err.message ||
        "Registration failed. Please try again."
    );
}
  };

  // Switch back to normal registration
  const switchToNormalRegistration = () => {
    setIsGoogleSignup(false);
    setGoogleCredential("");
    setError("");

    setFormData((prev) => ({
      ...prev,
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    }));
  };

  const inputClass =
    "min-h-12 w-full min-w-0 rounded-xl border border-gray-200 px-4 py-3 text-base outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF4FA] px-3 py-5 sm:px-4 sm:py-10">

      <div className="w-full min-w-0 max-w-2xl rounded-2xl bg-white p-4 shadow-xl shadow-purple-100 sm:rounded-3xl sm:p-8 md:p-10">

        {/* Logo */}
        <Link
          to="/"
          className="mb-5 flex items-center justify-center gap-2 sm:mb-7"
        >
          <GraduationCap
            className="text-purple-700"
            size={36}
          />

          <span className="text-2xl font-bold text-[#54218A]">
            UniProjects
          </span>
        </Link>

        {/* Heading */}
        <div className="mb-5 text-center sm:mb-7">
          <h1 className="text-2xl font-bold text-[#241735] sm:text-3xl">
            Create Your Account
          </h1>

          <p className="mt-2 text-gray-500">
            Join UniProjects and start building your future.
          </p>
        </div>

        {/* Google Sign-In remains visible so the user can switch accounts. */}
        <div className="mb-6">
          <div
            ref={googleButtonRef}
            className="flex min-h-[44px] justify-center"
          />
        </div>

        <div className="mb-7 flex items-center gap-4">
          <div className="h-px flex-1 bg-gray-200" />
          <span className="text-xs font-semibold uppercase text-gray-400">
            Or register with email
          </span>
          <div className="h-px flex-1 bg-gray-200" />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-5 rounded-xl bg-red-50 p-3 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Registration Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5"
        >

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Your full name"
              minLength={3}
              maxLength={100}
              required
              className={inputClass}
            />
          </div>

          {/* College Selector */}
          <div className="relative">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              College Name
            </label>

            {!customCollege ? (
              <>
                <div className="relative">
                  <input
                    type="text"
                    value={collegeSearch}
                    onChange={(e) => {
                      setCollegeSearch(e.target.value);
                      setCollegeDropdownOpen(true);
                      setFormData((prev) => ({ ...prev, collegeName: "" }));
                    }}
                    onFocus={() => {
                      if (collegeSearch === formData.collegeName) {
                        setCollegeSearch("");
                      }
                      setCollegeDropdownOpen(true);
                    }}
                    onBlur={() => {
                      // Delay closing so a college option can receive its click.
                      window.setTimeout(() => setCollegeDropdownOpen(false), 150);
                    }}
                    placeholder="Select college"
                    autoComplete="off"
                    className={`${inputClass} pr-10 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-500`}
                    required={!formData.collegeName}
                    aria-expanded={collegeDropdownOpen}
                    aria-label="Select or search college"
                  />
                  <ChevronDown
                    size={18}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                </div>

                {collegeDropdownOpen && (
                  <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-xl border border-purple-100 bg-white p-2 shadow-xl">
                    {collegeLoading ? (
                      <p className="px-3 py-3 text-sm text-gray-500">
                        Loading colleges...
                      </p>
                    ) : collegeOptions.length > 0 ? (
                      collegeOptions.map((college) => {
                        const name =
                          typeof college === "string"
                            ? college
                            : college.collegeName ||
                              college.name ||
                              college.instituteName;

                        const meta =
                          typeof college === "string"
                            ? ""
                            : [college.town, college.district]
                                .filter(Boolean)
                                .join(" • ");

                        return (
                          <button
                            key={
                              typeof college === "string"
                                ? college
                                : college.id || college.collegeCode || name
                            }
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => selectCollege(college)}
                            className="w-full rounded-lg px-3 py-3 text-left hover:bg-purple-50"
                          >
                            <span className="block text-sm font-medium text-gray-800">
                              {name}
                            </span>
                            {meta && (
                              <span className="mt-1 block text-xs text-gray-500">
                                {meta}
                              </span>
                            )}
                          </button>
                        );
                      })
                    ) : (
                      <p className="px-3 py-3 text-sm text-gray-500">
                        No matching colleges found.
                      </p>
                    )}

                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={enableCustomCollege}
                      className="mt-1 w-full rounded-lg border-t border-gray-100 px-3 py-3 text-left text-sm font-semibold text-purple-700 hover:bg-purple-50"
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
                  value={formData.collegeName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      collegeName: e.target.value,
                    }))
                  }
                  placeholder="Enter your college name"
                  maxLength={200}
                  required
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => {
                    setCustomCollege(false);
                    setCollegeSearch("");
                    setFormData((prev) => ({ ...prev, collegeName: "" }));
                  }}
                  className="mt-2 text-xs font-semibold text-purple-700 hover:underline"
                >
                  Choose from college list
                </button>
              </>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              readOnly={isGoogleSignup}
              required
              className={`${inputClass} ${
                isGoogleSignup ? "bg-gray-100" : ""
              }`}
            />
          </div>

          {/* Mobile Number */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Mobile Number
            </label>

            <div className="flex min-h-12 w-full items-center overflow-hidden rounded-xl border border-gray-200 bg-white transition focus-within:border-purple-500">
              <span className="select-none border-r border-gray-200 px-4 py-3 text-base font-medium text-gray-700">
                +91
              </span>
              <input
                type="tel"
                inputMode="numeric"
                autoComplete="tel-national"
                value={formData.mobileNumber.replace(/^\+91/, "")}
                onChange={(e) => {
                  const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setFormData((prev) => ({
                    ...prev,
                    mobileNumber: digits ? `+91${digits}` : "",
                  }));
                  setError("");
                }}
                placeholder="Enter 10-digit mobile number"
                maxLength={10}
                pattern="[6-9][0-9]{9}"
                required
                className="min-w-0 flex-1 border-0 bg-transparent px-4 py-3 text-base text-gray-800 outline-none ring-0 focus:border-0 focus:outline-none focus:ring-0"
              />
            </div>
          </div>

          {/* Searchable Branch / Course Selector */}
          <div className="relative">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Branch / Course
            </label>

            <div className="relative">
              <input
                type="text"
                value={branchSearch}
                onChange={(e) => {
                  setBranchSearch(e.target.value);
                  setBranchDropdownOpen(true);
                  setFormData((prev) => ({ ...prev, branch: "" }));
                }}
                onFocus={() => {
                  if (
                    branchSearch ===
                    (BRANCH_OPTIONS.find((item) => item.value === formData.branch)?.label || "")
                  ) {
                    setBranchSearch("");
                  }
                  setBranchDropdownOpen(true);
                }}
                onBlur={() => {
                  window.setTimeout(() => {
                    setBranchDropdownOpen(false);
                    const selected = BRANCH_OPTIONS.find(
                      (item) => item.value === formData.branch
                    );
                    if (selected) setBranchSearch(selected.label);
                  }, 150);
                }}
                placeholder="Search or select your branch"
                autoComplete="off"
                required={!formData.branch}
                aria-expanded={branchDropdownOpen}
                aria-label="Search or select branch/course"
                className={`${inputClass} pr-10`}
              />
              <ChevronDown
                size={18}
                className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>

            {branchDropdownOpen && (
              <div className="absolute left-0 right-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-xl border border-purple-100 bg-white p-2 shadow-xl">
                {branchOptions.length > 0 ? (
                  branchOptions.map((branch) => (
                    <button
                      key={branch.value}
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => selectBranch(branch)}
                      className="w-full rounded-lg px-3 py-3 text-left hover:bg-purple-50"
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
                  <p className="px-3 py-3 text-sm text-gray-500">
                    No matching course or branch found.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Password fields - Only normal registration */}
          {!isGoogleSignup && (
            <>
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create password"
                  minLength={8}
                  maxLength={72}
                  required
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  minLength={8}
                  maxLength={72}
                  required
                  className={`${inputClass} pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label={
                    showConfirmPassword
                      ? "Hide confirm password"
                      : "Show confirm password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {formData.confirmPassword.length > 0 &&
                formData.password !== formData.confirmPassword && (
                  <p className="mt-2 text-sm text-red-600" role="alert">
                    Passwords do not match.
                  </p>
                )}
            </div>
            </>
          )}

          {/* Referral Code */}
          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Referral Code
              <span className="ml-2 font-normal text-gray-400">
                (Optional)
              </span>
            </label>

            <input
              type="text"
              name="referralCode"
              value={formData.referralCode}
              onChange={handleChange}
              placeholder="Enter referral code"
              autoComplete="off"
              maxLength={10}
              className={inputClass}
            />

            {referralLoading && (
              <p className="mt-2 text-sm text-gray-500">
                Verifying referral code...
              </p>
            )}

            {!referralLoading && referralUser && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm font-medium text-green-700">
                <CheckCircle2 size={19} />
                Referred by <strong>{referralUser}</strong>
              </div>
            )}

            {!referralLoading && referralError && (
              <p className="mt-2 text-sm text-red-500">
                {referralError}
              </p>
            )}
          </div>

          {/* Submit */}
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={
                loading ||
                googleLoading ||
                referralLoading
              }
              className="min-h-12 w-full rounded-xl bg-[#54218A] px-4 py-3.5 font-semibold text-white transition hover:bg-[#7135AD] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Creating Account..."
                : googleLoading
                  ? "Authenticating..."
                  : isGoogleSignup
                    ? "Complete Registration"
                    : "Create Account"}
            </button>
          </div>

        </form>

        {/* Switch Account Method */}
        {isGoogleSignup && (
          <button
            type="button"
            onClick={switchToNormalRegistration}
            className="mt-4 w-full text-sm font-semibold text-purple-700 hover:underline"
          >
            Use normal registration instead
          </button>
        )}

        {/* Login */}
        <p className="mt-6 text-center text-sm text-gray-500 sm:mt-7">
          Already have an account?{" "}

          <Link
            to="/login"
            className="font-semibold text-purple-700 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;