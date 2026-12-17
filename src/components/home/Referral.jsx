import {
  Gift,
  Wallet,
  ArrowRight,
  TicketPercent,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";

function Referral() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-24">

      <div className="mx-auto max-w-7xl">

        <div className="grid items-center gap-10 overflow-hidden rounded-[28px] bg-gradient-to-br from-pink-100 to-purple-200 p-6 sm:rounded-[35px] sm:p-10 md:p-14 lg:grid-cols-2">

          <div>

            <span className="inline-flex items-center gap-2 font-bold text-primary">
              <Sparkles size={17} />
              UNIPROJECTS REWARDS
            </span>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-heading sm:text-4xl md:text-5xl">
              Get 5% Cashback on Every Project!
            </h2>

            <p className="mt-5 leading-8 text-text">
              Every successful project purchase earns you 5% cashback.
              Your cashback will be credited to your UniProjects Rewards
              account, where you can track and redeem your rewards.
            </p>

            <Link
              to="/rewards"
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:bg-primary-light sm:w-auto"
            >
              Explore My Rewards
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="flex justify-center py-6">

            <div className="relative flex h-64 w-64 flex-col items-center justify-center rounded-full bg-white shadow-2xl sm:h-72 sm:w-72">

              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-purple-100 text-primary sm:h-20 sm:w-20">
                <Gift size={40} />
              </div>

              <h3 className="mt-5 text-5xl font-extrabold text-primary">
                5%
              </h3>

              <p className="mt-2 font-bold text-gray-600">
                Cashback Reward
              </p>

              <div className="absolute -right-3 top-8 rounded-2xl bg-primary p-4 text-white shadow-lg sm:-right-5">
                <Wallet size={27} />
              </div>

              <div className="absolute -bottom-3 -left-3 rounded-2xl bg-pink-500 p-4 text-white shadow-lg">
                <TicketPercent size={27} />
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Referral;