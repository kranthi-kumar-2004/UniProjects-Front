import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rahul Kumar",
    role: "Final Year Student",
    message: "The project explanation session helped me understand the technologies and workflow clearly.",
    initials: "RK",
  },
  {
    name: "Priya Sharma",
    role: "Computer Science Student",
    message: "I received complete documentation and deployment assistance. The technical guidance was useful.",
    initials: "PS",
  },
  {
    name: "Arjun Reddy",
    role: "Engineering Student",
    message: "The team helped me turn my project idea into a working application.",
    initials: "AR",
  },
];

function Testimonials() {
  return (
    <section className="bg-white px-5 py-24">

      <div className="mx-auto max-w-7xl">

        <div className="mb-14 text-center">

          <span className="font-bold text-accent">STUDENT EXPERIENCES</span>

          <h2 className="mt-3 text-3xl font-extrabold text-heading md:text-4xl">
            What Students Say About Us
          </h2>

        </div>

        <div className="grid gap-7 md:grid-cols-3">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-3xl border border-purple-100 bg-background p-8"
            >

              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={18} fill="currentColor" />
                ))}
              </div>

              <p className="mt-6 leading-8 text-gray-600">
                "{item.message}"
              </p>

              <div className="mt-7 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-200 font-extrabold text-primary">
                  {item.initials}
                </div>

                <div>
                  <h3 className="font-extrabold text-heading">
                    {item.name}
                  </h3>

                  <p className="text-sm text-text">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Testimonials;