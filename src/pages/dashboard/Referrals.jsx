import { useState } from "react";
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
  Info,
  ShoppingBag,
  Coins,
  Clock,
} from "lucide-react";

function Referrals() {
  const [copied, setCopied] = useState(false);

  // Get logged-in user details
  const user = JSON.parse(
    sessionStorage.getItem("user") || "{}"
  );

  const referralCode = user.referralCode || "NOT-AVAILABLE";

  const referralLink =
    `${window.location.origin}/register?ref=${referralCode}`;

  const copyReferralCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      alert("Unable to copy referral code.");
    }
  };

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);

      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      alert("Unable to copy referral link.");
    }
  };

  const shareReferralLink = async () => {
    const shareData = {
      title: "Join UniProjects",
      text:
        "Explore academic projects with complete source code, documentation and project assistance. Join UniProjects using my referral link!",
      url: referralLink,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        if (error.name !== "AbortError") {
          copyReferralLink();
        }
      }
    } else {
      copyReferralLink();
    }
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 pb-8">

      {/* HEADER */}

      <div>

        <div className="mb-2 flex items-center gap-2 text-purple-700">
          <Gift size={22} />

          <span className="text-sm font-bold">
            UniProjects Rewards
          </span>
        </div>

        <h1 className="text-2xl font-extrabold text-[#241735] sm:text-3xl">
          Refer & Earn
        </h1>

        <p className="mt-2 text-sm leading-6 text-gray-500">
          Invite your friends to UniProjects and earn 5% cashback
          when they successfully purchase a project.
        </p>

      </div>

      {/* HERO REWARD CARD */}

      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-800 via-purple-700 to-violet-600 p-6 text-white sm:p-9">

        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10" />

        <div className="absolute -bottom-20 right-16 h-48 w-48 rounded-full bg-white/10" />

        <div className="relative z-10 max-w-lg">

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
            <Gift size={30} />
          </div>

          <p className="text-sm font-medium text-purple-100">
            Your referral reward
          </p>

          <h2 className="mt-2 text-5xl font-extrabold sm:text-6xl">
            5% CASHBACK
          </h2>

          <p className="mt-4 text-sm leading-7 text-purple-100 sm:text-base">
            Refer a friend to UniProjects. When your friend registers
            using your referral code and successfully purchases a
            project, you earn 5% cashback on their eligible purchase.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-xs font-semibold">
            <Sparkles size={15} />
            Earn rewards for every successful referral purchase
          </div>

        </div>

      </div>

      {/* REFERRAL CODE */}

      <div className="rounded-2xl border border-purple-100 bg-white p-5 shadow-sm sm:p-7">

        <div className="mb-5 flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
            <TicketPercent size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#241735]">
              Your Referral Code
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Share this unique code with your friends.
            </p>
          </div>

        </div>

        <div className="flex flex-col gap-3 sm:flex-row">

          <div className="flex min-h-14 min-w-0 flex-1 items-center justify-center rounded-xl border border-dashed border-purple-300 bg-purple-50 px-4 py-4">

            <span className="break-all text-xl font-extrabold tracking-widest text-purple-800 sm:text-2xl">
              {referralCode}
            </span>

          </div>

          <button
            onClick={copyReferralCode}
            disabled={referralCode === "NOT-AVAILABLE"}
            className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-purple-700 px-6 py-4 font-bold text-white transition hover:bg-purple-800 disabled:cursor-not-allowed disabled:opacity-50"
          >

            {copied ? (
              <>
                <Check size={18} />
                Copied
              </>
            ) : (
              <>
                <Copy size={18} />
                Copy Code
              </>
            )}

          </button>

        </div>

        <button
          onClick={shareReferralLink}
          disabled={referralCode === "NOT-AVAILABLE"}
          className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-purple-200 py-3.5 font-bold text-purple-700 transition hover:bg-purple-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Share2 size={18} />
          Share Referral Link
        </button>

      </div>

      {/* HOW IT WORKS */}

      <div>

        <h2 className="mb-4 text-xl font-extrabold text-[#241735]">
          How It Works
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

          <StepCard
            number="01"
            icon={Share2}
            title="Share Your Code"
            description="Share your unique referral code or referral link with your friends."
          />

          <StepCard
            number="02"
            icon={ShoppingBag}
            title="Friend Purchases"
            description="Your friend registers using your referral code and successfully purchases a project."
          />

          <StepCard
            number="03"
            icon={Wallet}
            title="Earn 5% Cashback"
            description="Receive 5% cashback in your UniProjects Rewards account."
          />

        </div>

      </div>

      {/* REFERRAL REWARD EXAMPLE */}

      <div className="rounded-2xl border border-purple-100 bg-white p-5 sm:p-7">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
            <Coins size={23} />
          </div>

          <div>
            <h2 className="font-bold text-[#241735]">
              Cashback Example
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              See how your referral reward is calculated.
            </p>
          </div>

        </div>

        <div className="mt-5 rounded-xl bg-purple-50 p-5">

          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-gray-600">
              Friend's project purchase
            </span>

            <span className="font-bold text-[#241735]">
              ₹3,000
            </span>
          </div>

          <div className="my-4 border-t border-purple-200" />

          <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-gray-600">
              Your cashback
            </span>

            <span className="text-xl font-extrabold text-green-600">
              ₹150
            </span>
          </div>

          <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-green-700">
            <Check size={15} />
            5% referral cashback
          </div>

        </div>

      </div>

      {/* REFERRAL STATISTICS */}

      <div>

        <h2 className="mb-4 text-xl font-extrabold text-[#241735]">
          Your Referral Activity
        </h2>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">

          <StatCard
            icon={Users}
            title="Total Referrals"
            value="—"
          />

          <StatCard
            icon={Wallet}
            title="Cashback Earned"
            value="—"
          />

        </div>

        <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">

          <Info
            size={19}
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <p className="text-xs leading-5 text-blue-800">
            Referral statistics and cashback history will appear
            here once referral tracking is connected to the backend.
          </p>

        </div>

      </div>

      {/* REWARDS PAGE */}

      <div className="rounded-2xl border border-green-100 bg-green-50 p-5 sm:p-6">

        <div className="flex items-start gap-3">

          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-green-700">
            <Wallet size={23} />
          </div>

          <div className="min-w-0 flex-1">

            <h2 className="font-bold text-[#241735]">
              Your Rewards Wallet
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              Track your earned cashback, check your reward history
              and redeem your available rewards from the Rewards page.
            </p>

            <Link
              to="/rewards"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-bold text-white transition hover:bg-green-800 sm:w-auto"
            >
              Go to Rewards
              <ArrowRight size={17} />
            </Link>

          </div>

        </div>

      </div>

      {/* REFERRAL TERMS */}

      <div className="rounded-2xl border border-gray-100 bg-white p-5">

        <h3 className="font-bold text-[#241735]">
          Referral Terms
        </h3>

        <ul className="mt-3 space-y-3 text-sm leading-6 text-gray-500">

          <li>
            • Your friend must register using your referral code.
          </li>

          <li>
            • The referral reward is earned after your friend successfully completes a qualifying project purchase.
          </li>

          <li>
            • You receive 5% cashback on the eligible referred purchase.
          </li>

          <li>
            • Cashback is credited to your UniProjects Rewards account after payment verification.
          </li>

          <li>
            • Rewards can be tracked and redeemed through the Rewards page, subject to applicable redemption rules.
          </li>

          <li>
            • Each qualifying purchase can generate a referral reward only once.
          </li>

          <li>
            • Referral rewards are subject to UniProjects verification.
          </li>

        </ul>

      </div>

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
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-purple-800"
        >
          Explore Projects
          <ArrowRight size={17} />
        </Link>

      </div>

    </div>
  );
}

/* =====================================================
   STEP CARD
===================================================== */

function StepCard({ number, icon: Icon, title, description }) {
  return (
    <div className="rounded-2xl border border-purple-100 bg-white p-5">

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

/* =====================================================
   STATISTICS CARD
===================================================== */

function StatCard({ icon: Icon, title, value }) {
  return (
    <div className="min-w-0 rounded-2xl border border-purple-100 bg-white p-4 sm:p-5">

      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
        <Icon size={21} />
      </div>

      <p className="mt-4 break-words text-xs text-gray-500 sm:text-sm">
        {title}
      </p>

      <h3 className="mt-1 text-2xl font-extrabold text-[#241735]">
        {value}
      </h3>

    </div>
  );
}

export default Referrals;