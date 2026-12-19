
import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import {
    Gift,
    Copy,
    Check,
    Share2,
    Users,
    TicketPercent,
    ArrowRight,
    Sparkles,
    Wallet,
    ShoppingBag,
    Coins,
    Clock,
    IndianRupee,
    ArrowDownToLine,
    X,
    CalendarDays,
    CircleCheck,
    AlertCircle,
    TrendingUp,
    LoaderCircle,
    RefreshCw,
    History,
} from "lucide-react";

import api from "../../services/api";

function Referrals() {
    const [dashboard, setDashboard] = useState(null);
    const [withdrawals, setWithdrawals] = useState([]);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [copied, setCopied] = useState(false);
    const [showWithdraw, setShowWithdraw] = useState(false);

    const [withdrawAmount, setWithdrawAmount] = useState("");
    const [upiId, setUpiId] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const user = JSON.parse(sessionStorage.getItem("user") || "{}");

    const referralCode = dashboard?.referralCode || user.referralCode || "";
    const referralLink =
        `${window.location.origin}/register?ref=${referralCode}`;

    const fetchReferralData = useCallback(async (showLoader = true) => {
        try {
            if (showLoader) {
                setLoading(true);
            } else {
                setRefreshing(true);
            }

            setError("");

            const [dashboardResponse, withdrawalResponse] =
                await Promise.all([
                    api.get("/referrals/dashboard"),
                    api.get("/referrals/withdrawals"),
                ]);

            setDashboard(dashboardResponse.data);
            setWithdrawals(
                Array.isArray(withdrawalResponse.data)
                    ? withdrawalResponse.data
                    : []
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to load referral information."
            );
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchReferralData();
    }, [fetchReferralData]);

    const formatCurrency = (amount) =>
        `₹${Number(amount || 0).toLocaleString("en-IN", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })}`;

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const copyText = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setMessage("Unable to copy. Please copy manually.");
        }
    };

    const shareReferralLink = async () => {
        const shareData = {
            title: "Join UniProjects",
            text: "Join UniProjects using my referral link!",
            url: referralLink,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                if (err.name !== "AbortError") {
                    copyText(referralLink);
                }
            }
        } else {
            copyText(referralLink);
        }
    };

    const handleWithdrawal = async (e) => {
        e.preventDefault();

        if (submitting) return;

        const amount = Number(withdrawAmount);

        if (!amount || amount <= 0) {
            setMessage("Enter a valid withdrawal amount.");
            return;
        }

        if (amount > Number(dashboard?.availableBalance || 0)) {
            setMessage("Insufficient cashback balance.");
            return;
        }

        if (!upiId.trim()) {
            setMessage("Enter your UPI ID.");
            return;
        }

        try {
            setSubmitting(true);
            setMessage("");

            await api.post("/referrals/withdraw", {
                amount,
                upiId: upiId.trim(),
            });

            setShowWithdraw(false);
            setWithdrawAmount("");
            setUpiId("");

            setMessage("Withdrawal request submitted successfully.");

            await fetchReferralData(false);

        } catch (err) {
            setMessage(
                err.response?.data?.message ||
                "Unable to submit withdrawal request."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const wallet = {
        availableBalance: dashboard?.availableBalance || 0,
        lifetimeEarnings: dashboard?.lifetimeEarnings || 0,
        withdrawnAmount: dashboard?.withdrawnAmount || 0,
        pendingWithdrawals: dashboard?.pendingWithdrawals || 0,
    };

    const history = dashboard?.history || [];

    const getStatusStyle = (status) => {
        switch (status) {
            case "CREDITED":
                return "bg-green-100 text-green-700";

            case "PENDING":
                return "bg-amber-100 text-amber-700";

            case "APPROVED":
                return "bg-blue-100 text-blue-700";

            case "PAID":
                return "bg-green-100 text-green-700";

            case "REJECTED":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-600";
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="text-center">
                    <LoaderCircle
                        size={35}
                        className="mx-auto animate-spin text-purple-700"
                    />
                    <p className="mt-3 text-sm text-gray-500">
                        Loading referral dashboard...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-6xl space-y-6 pb-10">

            {/* HEADER */}
            <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-purple-700">
                        <Gift size={21} />
                        <span className="text-sm font-bold">
                            UniProjects Rewards
                        </span>
                    </div>

                    <h1 className="text-2xl font-extrabold text-[#241735] sm:text-3xl">
                        Refer & Earn
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Invite friends and earn 5% cashback on eligible purchases.
                    </p>
                </div>

                <button
                    onClick={() => fetchReferralData(false)}
                    disabled={refreshing}
                    className="flex items-center gap-2 rounded-xl border border-purple-200 px-4 py-2.5 text-sm font-semibold text-purple-700 hover:bg-purple-50 disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "animate-spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {message && (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-purple-200 bg-purple-50 p-4 text-sm text-purple-800">
                    <span>{message}</span>
                    <button onClick={() => setMessage("")}>
                        <X size={17} />
                    </button>
                </div>
            )}

            {/* REWARD BANNER */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 via-purple-700 to-violet-600 p-6 text-white sm:p-8">
                <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
                <div className="absolute -bottom-20 right-20 h-48 w-48 rounded-full bg-white/10" />

                <div className="relative z-10 max-w-xl">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                        <Gift size={27} />
                    </div>

                    <p className="text-sm text-purple-100">
                        Your referral reward
                    </p>

                    <h2 className="mt-2 text-4xl font-extrabold sm:text-5xl">
                        {dashboard?.rewardPercentage || 5}% CASHBACK
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-purple-100">
                        Earn cashback whenever students who register using
                        your referral code successfully purchase eligible projects.
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold">
                        <Sparkles size={15} />
                        Rewards credited after successful payment
                    </div>
                </div>
            </div>

            {/* WALLET */}
            <section>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-extrabold text-[#241735]">
                            Referral Wallet
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Track your cashback and withdrawals.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowWithdraw(true)}
                        disabled={Number(wallet.availableBalance) <= 0}
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <ArrowDownToLine size={18} />
                        Withdraw
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-2xl bg-gradient-to-br from-green-600 to-emerald-700 p-5 text-white">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-green-100">
                                Available Balance
                            </span>
                            <Wallet size={22} />
                        </div>

                        <h3 className="mt-4 text-3xl font-extrabold">
                            {formatCurrency(wallet.availableBalance)}
                        </h3>

                        <p className="mt-2 text-xs text-green-100">
                            Available for withdrawal
                        </p>
                    </div>

                    <WalletCard
                        title="Lifetime Earnings"
                        amount={wallet.lifetimeEarnings}
                        description="Total cashback earned"
                        icon={TrendingUp}
                    />

                    <WalletCard
                        title="Total Withdrawn"
                        amount={wallet.withdrawnAmount}
                        description="Successfully paid"
                        icon={ArrowDownToLine}
                    />
                </div>

                {Number(wallet.pendingWithdrawals) > 0 && (
                    <div className="mt-4 flex items-center gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
                        <Clock className="shrink-0 text-amber-600" size={20} />
                        <div>
                            <p className="text-sm font-bold text-amber-800">
                                Withdrawal amount reserved
                            </p>
                            <p className="text-xs text-amber-700">
                                {formatCurrency(wallet.pendingWithdrawals)} is
                                pending or approved for payment.
                            </p>
                        </div>
                    </div>
                )}
            </section>

            {/* REFERRAL CODE */}
            <section className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                        <TicketPercent size={23} />
                    </div>

                    <div>
                        <h2 className="font-bold text-[#241735]">
                            Your Referral Code
                        </h2>
                        <p className="mt-1 text-xs text-gray-500">
                            Share your unique code with friends.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="flex min-h-14 min-w-0 flex-1 items-center justify-center rounded-xl border border-dashed border-purple-300 bg-purple-50 px-4 py-4">
                        <span className="break-all text-xl font-extrabold tracking-widest text-purple-800">
                            {referralCode || "NOT-AVAILABLE"}
                        </span>
                    </div>

                    <button
                        onClick={() => copyText(referralCode)}
                        disabled={!referralCode}
                        className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-purple-700 px-6 py-4 font-bold text-white hover:bg-purple-800 disabled:opacity-50"
                    >
                        {copied ? <Check size={18} /> : <Copy size={18} />}
                        {copied ? "Copied" : "Copy Code"}
                    </button>
                </div>

                <button
                    onClick={shareReferralLink}
                    disabled={!referralCode}
                    className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-purple-200 py-3.5 font-bold text-purple-700 hover:bg-purple-50 disabled:opacity-50"
                >
                    <Share2 size={18} />
                    Share Referral Link
                </button>
            </section>

            {/* STATISTICS */}
            <section>
                <h2 className="mb-4 text-xl font-extrabold text-[#241735]">
                    Referral Overview
                </h2>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <StatCard
                        icon={Users}
                        title="Total Referrals"
                        value={dashboard?.totalReferrals || 0}
                    />

                    <StatCard
                        icon={ShoppingBag}
                        title="Successful Purchases"
                        value={dashboard?.successfulPurchases || 0}
                    />

                    <StatCard
                        icon={Coins}
                        title="Cashback Earned"
                        value={formatCurrency(wallet.lifetimeEarnings)}
                    />
                </div>
            </section>

            {/* PURCHASE HISTORY */}
            <section className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                        <ShoppingBag size={22} className="text-purple-700" />

                        <div>
                            <h2 className="font-bold text-[#241735]">
                                Referral Purchase History
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Purchases made by students you referred.
                            </p>
                        </div>
                    </div>
                </div>

                {history.length === 0 ? (
                    <EmptyState
                        icon={Users}
                        text="No referral purchases yet."
                    />
                ) : (
                    <div className="divide-y divide-gray-100">
                        {history.map((item) => (
                            <div
                                key={item.id}
                                className="p-5 transition hover:bg-purple-50/40 sm:p-6"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold text-purple-700">
                                                {item.studentName?.charAt(0) || "S"}
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="truncate font-bold text-[#241735]">
                                                    {item.studentName}
                                                </h3>
                                                <p className="text-xs text-gray-500">
                                                    Referred student
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 rounded-xl bg-gray-50 p-3">
                                            <p className="text-xs text-gray-500">
                                                Purchased Project
                                            </p>

                                            <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                                                {item.projectName}
                                            </p>

                                            <div className="mt-3 flex flex-wrap justify-between gap-3">
                                                <div>
                                                    <p className="text-xs text-gray-500">
                                                        Project Price
                                                    </p>
                                                    <p className="mt-1 font-bold text-[#241735]">
                                                        {formatCurrency(item.projectPrice)}
                                                    </p>
                                                </div>

                                                <div>
                                                    <p className="text-xs text-gray-500">
                                                        Cashback Earned
                                                    </p>
                                                    <p className="mt-1 font-extrabold text-green-600">
                                                        +{formatCurrency(item.cashback)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                                        <StatusBadge status={item.status} />

                                        <p className="flex items-center gap-1 text-xs text-gray-400">
                                            <CalendarDays size={13} />
                                            {formatDate(item.date)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* WITHDRAWAL HISTORY */}
            <section className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">
                <div className="border-b border-gray-100 p-5">
                    <div className="flex items-center gap-3">
                        <History size={22} className="text-purple-700" />

                        <div>
                            <h2 className="font-bold text-[#241735]">
                                Withdrawal History
                            </h2>
                            <p className="mt-1 text-xs text-gray-500">
                                Track your cashback withdrawal requests.
                            </p>
                        </div>
                    </div>
                </div>

                {withdrawals.length === 0 ? (
                    <EmptyState
                        icon={Wallet}
                        text="No withdrawal requests yet."
                    />
                ) : (
                    <div className="divide-y divide-gray-100">
                        {withdrawals.map((item) => (
                            <div
                                key={item.id}
                                className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div>
                                    <p className="font-bold text-[#241735]">
                                        {formatCurrency(item.amount)}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        UPI: {item.upiId}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400">
                                        {formatDate(item.createdAt)}
                                    </p>

                                    {item.adminRemarks && (
                                        <p className="mt-2 text-xs text-gray-500">
                                            Admin: {item.adminRemarks}
                                        </p>
                                    )}
                                </div>

                                <StatusBadge status={item.status} />
                            </div>
                        ))}
                    </div>
                )}
            </section>

            {/* HOW IT WORKS */}
            <section>
                <h2 className="mb-4 text-xl font-extrabold text-[#241735]">
                    How It Works
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <StepCard
                        number="01"
                        icon={Share2}
                        title="Share Your Code"
                        description="Share your unique referral code with friends."
                    />

                    <StepCard
                        number="02"
                        icon={ShoppingBag}
                        title="Friend Purchases"
                        description="Your friend registers using your code and purchases an eligible project."
                    />

                    <StepCard
                        number="03"
                        icon={Wallet}
                        title="Earn Cashback"
                        description="Earn 5% cashback after successful payment verification."
                    />
                </div>
            </section>

            {/* EXPLORE PROJECTS */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-100 bg-purple-50 p-5 sm:flex-row sm:items-center">
                <div>
                    <h3 className="font-bold text-[#241735]">
                        Ready to explore more projects?
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Discover your next academic project.
                    </p>
                </div>

                <Link
                    to="/projects"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white hover:bg-purple-800"
                >
                    Explore Projects
                    <ArrowRight size={17} />
                </Link>
            </div>

            {/* WITHDRAWAL MODAL */}
            {showWithdraw && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white shadow-2xl">

                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <div>
                                <h2 className="text-lg font-extrabold text-[#241735]">
                                    Withdraw Cashback
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    Submit your UPI withdrawal request.
                                </p>
                            </div>

                            <button
                                onClick={() => setShowWithdraw(false)}
                                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleWithdrawal} className="space-y-5 p-5">
                            <div className="rounded-xl bg-green-50 p-4">
                                <p className="text-xs font-medium text-green-700">
                                    Available Balance
                                </p>
                                <h3 className="mt-1 text-3xl font-extrabold text-green-700">
                                    {formatCurrency(wallet.availableBalance)}
                                </h3>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Withdrawal Amount
                                </label>

                                <div className="relative">
                                    <IndianRupee
                                        size={17}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                                    <input
                                        type="number"
                                        min="1"
                                        max={wallet.availableBalance}
                                        step="0.01"
                                        required
                                        value={withdrawAmount}
                                        onChange={(e) => setWithdrawAmount(e.target.value)}
                                        placeholder="Enter amount"
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    UPI ID
                                </label>

                                <input
                                    type="text"
                                    required
                                    value={upiId}
                                    onChange={(e) => setUpiId(e.target.value)}
                                    placeholder="example@upi"
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-100"
                                />
                            </div>

                            <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                                Your request will be reviewed by the admin.
                                Payment is processed separately after approval.
                            </div>

                            <button
                                type="submit"
                                disabled={
                                    submitting ||
                                    !withdrawAmount ||
                                    Number(withdrawAmount) <= 0 ||
                                    Number(withdrawAmount) > wallet.availableBalance ||
                                    !upiId.trim()
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-700 py-3.5 font-bold text-white hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submitting ? (
                                    <>
                                        <LoaderCircle size={18} className="animate-spin" />
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <ArrowDownToLine size={18} />
                                        Submit Withdrawal Request
                                    </>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function WalletCard({ title, amount, description, icon: Icon }) {
    return (
        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                    {title}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Icon size={21} />
                </div>
            </div>

            <h3 className="mt-4 text-3xl font-extrabold text-[#241735]">
                ₹{Number(amount || 0).toLocaleString("en-IN")}
            </h3>

            <p className="mt-2 text-xs text-gray-500">
                {description}
            </p>
        </div>
    );
}

function StatCard({ icon: Icon, title, value }) {
    return (
        <div className="min-w-0 rounded-2xl border border-purple-100 bg-white p-4 shadow-sm sm:p-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                <Icon size={21} />
            </div>

            <p className="mt-4 text-xs text-gray-500 sm:text-sm">
                {title}
            </p>

            <h3 className="mt-1 break-words text-2xl font-extrabold text-[#241735]">
                {value}
            </h3>
        </div>
    );
}

function StepCard({ number, icon: Icon, title, description }) {
    return (
        <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                    <Icon size={22} />
                </div>

                <span className="text-2xl font-extrabold text-purple-100">
                    {number}
                </span>
            </div>

            <h3 className="mt-5 font-bold text-[#241735]">
                {title}
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
                {description}
            </p>
        </div>
    );
}

function StatusBadge({ status }) {
    const styles = {
        CREDITED: "bg-green-100 text-green-700",
        PENDING: "bg-amber-100 text-amber-700",
        APPROVED: "bg-blue-100 text-blue-700",
        PAID: "bg-green-100 text-green-700",
        REJECTED: "bg-red-100 text-red-700",
    };

    return (
        <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${styles[status] || "bg-gray-100 text-gray-600"}`}>
            {status || "UNKNOWN"}
        </span>
    );
}

function EmptyState({ icon: Icon, text }) {
    return (
        <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-purple-50 text-purple-600">
                <Icon size={25} />
            </div>
            <p className="mt-3 text-sm text-gray-500">{text}</p>
        </div>
    );
}

export default Referrals;
