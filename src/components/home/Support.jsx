import {
  Headphones,
  MessageCircle,
  Clock,
  ArrowRight,
} from "lucide-react";

import { Link } from "react-router-dom";

function Support() {
  return (
    <section className="px-5 py-20">

      <div className="mx-auto max-w-7xl rounded-[30px] bg-purple-50 p-8 md:p-14">

        <div className="grid items-center gap-10 md:grid-cols-2">

          <div>

            <span className="font-bold text-accent">
              WE ARE HERE TO HELP
            </span>

            <h2 className="mt-4 text-3xl font-extrabold text-heading md:text-4xl">
              Need Help With Your Project?
            </h2>

            <p className="mt-5 leading-8 text-text">
              Have questions about project selection, development or
              implementation? Our support team is available 24/7.
            </p>

            <Link
              to="/contact-s"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 font-bold text-white transition hover:bg-primary-light"
            >
              Contact Support
              <ArrowRight size={18} />
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-5">

            <div className="rounded-3xl bg-white p-7 shadow-sm">
              <Headphones size={35} className="text-primary" />
              <h3 className="mt-5 font-extrabold text-heading">
                24/7 Support
              </h3>
              <p className="mt-2 text-sm text-text">
                Support availability around the clock.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-7 shadow-sm">
              <Clock size={35} className="text-primary" />
              <h3 className="mt-5 font-extrabold text-heading">
                Within 1 Hour
              </h3>
              <p className="mt-2 text-sm text-text">
                Target response time for customer queries.
              </p>
            </div>

            <div className="col-span-2 rounded-3xl bg-primary p-7 text-white">
              <MessageCircle size={35} />
              <h3 className="mt-4 text-xl font-extrabold">
                Let's Talk About Your Idea
              </h3>
              <p className="mt-2 text-sm text-purple-100">
                We're ready to help you move forward.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Support;