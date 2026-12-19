import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  Eye,
  EyeOff,
  GraduationCap,
  ShieldCheck,
  ArrowLeft,
  Mail,
  Lock,
  RefreshCw,
  CheckCircle2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

import {
  initializeGoogle,
  renderGoogleButton,
} from "../services/googleAuth";

import api from "../services/api";

function Login() {
  const { login, googleLogin, loading } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const googleButtonRef = useRef(null);
  const googleCallbackRef = useRef(null);

  // Login states
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);

  const [formData, setFormData] = useState({
    identifier: "",
    password: "",
  });

  // Forgot password states
  const [forgotMode, setForgotMode] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [resetLoading, setResetLoading] = useState(false);

  const [successMessage, setSuccessMessage] = useState("");

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [resetData, setResetData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Role-based redirect after successful login
const redirectAfterLogin = () => {

    let authenticatedUser = null;

    try {
        authenticatedUser = JSON.parse(
            sessionStorage.getItem("user")
        );
    } catch {
        authenticatedUser = null;
    }

    const role = String(authenticatedUser?.role || "")
        .replace("ROLE_", "")
        .toUpperCase();

    if (role === "ADMIN") {
        navigate("/admin", { replace: true });
        return;
    }

    if (role === "STUDENT") {

        const destination =
            location.state?.from?.pathname || "/dashboard";

        navigate(
            destination.startsWith("/admin")
                ? "/dashboard"
                : destination,
            { replace: true }
        );

        return;
    }

    navigate("/login", { replace: true });
};

  // Decode Google profile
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

  // Normal login input
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Normal login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    try {
      await login(formData);
      redirectAfterLogin();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid email/mobile number or password."
      );
    }
  };

  // Google login
  const handleGoogleResponse = async (response) => {
    try {
      setError("");
      setGoogleLoading(true);

      if (!response.credential) {
        throw new Error(
          "Google authentication failed."
        );
      }

      try {
        await googleLogin(response.credential);

        redirectAfterLogin();
        return;

      } catch (err) {
        if (err.response?.status === 404) {
          const profile = decodeGoogleProfile(
            response.credential
          );

          if (
            !profile.email ||
            profile.email_verified !== true
          ) {
            throw new Error(
              "Please use a verified Google email."
            );
          }

          navigate("/register", {
            replace: true,
            state: {
              googleCredential: response.credential,
              googleProfile: {
                fullName: profile.name || "",
                email: profile.email || "",
              },
            },
          });

          return;
        }

        throw err;
      }

    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.message ||
          "Google login failed. Please try again."
      );
    } finally {
      setGoogleLoading(false);
    }
  };

  // Keep latest Google callback available
  useEffect(() => {
    googleCallbackRef.current = handleGoogleResponse;
  });

  // Initialize Google login whenever the login screen becomes visible.
  // The Google button container is unmounted while Forgot Password is open,
  // so the effect must run again when forgotMode changes back to false.
  useEffect(() => {
    if (forgotMode) return;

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

        if (!ready) return false;

        renderGoogleButton(googleButtonRef.current);
        return true;
      } catch (err) {
        setError(err.message || "Unable to load Google sign-in.");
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
      if (interval) window.clearInterval(interval);
    };
  }, [forgotMode]);

  // Forgot password input
  const handleResetChange = (e) => {
    setResetData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Open forgot password
  const openForgotPassword = () => {
    setError("");
    setSuccessMessage("");

    setResetData({
      email: formData.identifier.includes("@")
        ? formData.identifier.trim()
        : "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    });

    setOtpSent(false);
    setOtpVerified(false);
    setForgotMode(true);
  };

  // Return to login
  const backToLogin = () => {
    setForgotMode(false);
    setOtpSent(false);
    setOtpVerified(false);

    setError("");
    setSuccessMessage("");

    setResetData({
      email: "",
      otp: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  // Step 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");
    setResetLoading(true);

    try {
      await api.post("/auth/forgot-password", {
        email: resetData.email.trim(),
      });

      setOtpSent(true);

      setSuccessMessage(
        "OTP has been sent."
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to send OTP. Please try again."
      );
    } finally {
      setResetLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");
    setResetLoading(true);

    try {
      await api.post("/auth/verify-reset-otp", {
        email: resetData.email.trim(),
        otp: resetData.otp,
      });

      setOtpVerified(true);

      setSuccessMessage(
        "OTP verified successfully."
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Invalid or expired OTP."
      );
    } finally {
      setResetLoading(false);
    }
  };

  // Step 3: Resend OTP
  const handleResendOtp = async () => {
    setError("");
    setSuccessMessage("");
    setResetLoading(true);

    try {
      await api.post("/auth/forgot-password", {
        email: resetData.email.trim(),
      });

      setResetData((prev) => ({
        ...prev,
        otp: "",
      }));

      setSuccessMessage(
        "A new OTP has been requested."
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to resend OTP."
      );
    } finally {
      setResetLoading(false);
    }
  };

  // Step 4: Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    if (
      resetData.newPassword !==
      resetData.confirmPassword
    ) {
      setError("Passwords do not match.");
      return;
    }

    if (resetData.newPassword.length < 8) {
      setError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    setResetLoading(true);

    try {
      await api.post("/auth/reset-password", {
        email: resetData.email.trim(),
        otp: resetData.otp,
        newPassword: resetData.newPassword,
        confirmPassword: resetData.confirmPassword,
      });

      // Return to the login form and prefill the email address.
      setFormData({
        identifier: resetData.email.trim(),
        password: "",
      });

      setOtpSent(false);
      setOtpVerified(false);
      setResetData({
        email: "",
        otp: "",
        newPassword: "",
        confirmPassword: "",
      });

      setForgotMode(false);
      setError("");
      setSuccessMessage(
        "Your password has been reset successfully! Please log in using your new password."
      );

    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to reset password. Please try again."
      );
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FFF4FA] px-4 py-10">

      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl shadow-purple-100 sm:p-10">

        {/* Logo */}
        <Link
          to="/"
          className="mb-8 flex items-center justify-center gap-2"
        >
          <GraduationCap
            className="text-purple-700"
            size={36}
          />

          <span className="text-2xl font-extrabold text-[#54218A]">
            UniProjects
          </span>
        </Link>

        {!forgotMode ? (
          <>
            {/* Login heading */}
            <div className="mb-7 text-center">
              <h1 className="text-3xl font-bold text-[#241735]">
                Welcome Back!
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Login to continue your learning journey.
              </p>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Password reset success message */}
            {successMessage && (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700"
              >
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                <span>{successMessage}</span>
              </div>
            )}

            {/* Google Sign In */}
            <div className="mb-6">
              <div
                ref={googleButtonRef}
                className="flex min-h-[44px] w-full justify-center"
              />

              {googleLoading && (
                <p className="mt-3 text-center text-sm text-purple-600">
                  Authenticating with Google...
                </p>
              )}
            </div>

            {/* Divider */}
            <div className="mb-6 flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200" />

              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Or continue with
              </span>

              <div className="h-px flex-1 bg-gray-200" />
            </div>

            {/* Login form */}
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              {/* Email or mobile */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email or Mobile Number
                </label>

                <input
                  type="text"
                  name="identifier"
                  value={formData.identifier}
                  onChange={handleChange}
                  placeholder="Enter email or mobile number"
                  autoComplete="username"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Password
                </label>

                <div className="relative">
                  <input
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>

                {/* Forgot password link */}
                <div className="mt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={openForgotPassword}
                    className="text-sm font-semibold text-purple-700 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              </div>

              {/* Login button */}
              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full rounded-xl bg-[#54218A] py-3.5 font-bold text-white shadow-lg shadow-purple-200 transition hover:bg-[#7135AD] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? "Logging in..."
                  : "Login"}
              </button>
            </form>

            {/* Security */}
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={15} />
              Your account is securely protected.
            </div>

            {/* Register link */}
            <p className="mt-7 text-center text-sm text-gray-500">
              Don't have an account?{" "}

              <Link
                to="/register"
                className="font-bold text-purple-700 hover:underline"
              >
                Create Account
              </Link>
            </p>
          </>
        ) : (
          <>
            {/* Forgot password heading */}
            <button
              type="button"
              onClick={backToLogin}
              className="mb-6 flex items-center gap-2 text-sm font-semibold text-purple-700 hover:underline"
            >
              <ArrowLeft size={18} />
              Back to Login
            </button>

            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
                {otpVerified ? (
                  <Lock
                    size={30}
                    className="text-purple-700"
                  />
                ) : (
                  <Mail
                    size={30}
                    className="text-purple-700"
                  />
                )}
              </div>

              <h1 className="text-2xl font-bold text-[#241735]">
                {otpVerified
                  ? "Create New Password"
                  : otpSent
                    ? "Verify Your Email"
                    : "Forgot Password?"}
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                {otpVerified
                  ? "Enter your new password below."
                  : otpSent
                    ? "Enter the OTP sent to your registered email."
                    : "Enter your registered email to receive an OTP."}
              </p>
            </div>

            {/* Error message */}
            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {/* Success message */}
            {successMessage && (
              <div className="mb-5 flex items-start gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                <CheckCircle2
                  size={18}
                  className="mt-0.5 shrink-0"
                />

                <span>{successMessage}</span>
              </div>
            )}

            {/* Step 1: Email */}
            {!otpSent && (
              <form
                onSubmit={handleSendOtp}
                className="space-y-5"
              >
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Registered Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={resetData.email}
                    onChange={handleResetChange}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                  />
                </div>

                <button
                  type="submit"
                  disabled={resetLoading}
                  className="w-full rounded-xl bg-[#54218A] py-3.5 font-bold text-white transition hover:bg-[#7135AD] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {resetLoading
                    ? "Sending OTP..."
                    : "Send OTP"}
                </button>
              </form>
            )}

            {/* Step 2: OTP */}
            {otpSent && !otpVerified && (
              <div>
                <div className="mb-5 rounded-xl bg-purple-50 p-3 text-center">
                  <p className="text-sm text-gray-600">
                    OTP requested for
                  </p>

                  <p className="mt-1 break-all text-sm font-bold text-purple-700">
                    {resetData.email}
                  </p>
                </div>

                <form
                  onSubmit={handleVerifyOtp}
                  className="space-y-5"
                >
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-gray-700">
                      Enter 6-digit OTP
                    </label>

                    <input
                      type="text"
                      name="otp"
                      value={resetData.otp}
                      onChange={(e) => {
                        const value = e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6);

                        setResetData((prev) => ({
                          ...prev,
                          otp: value,
                        }));
                      }}
                      placeholder="000000"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-4 text-center text-xl font-bold tracking-[0.6em] outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={
                      resetLoading ||
                      resetData.otp.length !== 6
                    }
                    className="w-full rounded-xl bg-[#54218A] py-3.5 font-bold text-white transition hover:bg-[#7135AD] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {resetLoading
                      ? "Verifying..."
                      : "Verify OTP"}
                  </button>
                </form>

                <div className="mt-5 text-center">
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resetLoading}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-purple-700 hover:underline disabled:opacity-50"
                  >
                    <RefreshCw size={15} />
                    Resend OTP
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: New password */}
            {otpVerified && (
              <form
                onSubmit={handleResetPassword}
                className="space-y-5"
              >
                {/* New password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    New Password
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showNewPassword
                          ? "text"
                          : "password"
                      }
                      name="newPassword"
                      value={resetData.newPassword}
                      onChange={handleResetChange}
                      placeholder="Enter new password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowNewPassword(!showNewPassword)
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                      aria-label={
                        showNewPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showNewPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>

                  <p className="mt-1 text-xs text-gray-400">
                    Minimum 8 characters.
                  </p>
                </div>

                {/* Confirm password */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Confirm New Password
                  </label>

                  <div className="relative">
                    <input
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      name="confirmPassword"
                      value={resetData.confirmPassword}
                      onChange={handleResetChange}
                      placeholder="Confirm new password"
                      autoComplete="new-password"
                      required
                      className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                      aria-label={
                        showConfirmPassword
                          ? "Hide password"
                          : "Show password"
                      }
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </button>
                  </div>

                  {resetData.confirmPassword &&
                    resetData.newPassword !==
                      resetData.confirmPassword && (
                      <p className="mt-2 text-sm text-red-500">
                        Passwords do not match.
                      </p>
                    )}
                </div>

                {/* Reset button */}
                <button
                  type="submit"
                  disabled={
                    resetLoading ||
                    resetData.newPassword.length < 8 ||
                    resetData.newPassword !==
                      resetData.confirmPassword
                  }
                  className="w-full rounded-xl bg-[#54218A] py-3.5 font-bold text-white transition hover:bg-[#7135AD] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {resetLoading
                    ? "Changing Password..."
                    : "Change Password"}
                </button>
              </form>
            )}

            <div className="mt-7 flex items-center justify-center gap-2 text-xs text-gray-400">
              <ShieldCheck size={15} />
              Your account is securely protected.
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;