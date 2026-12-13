import { Link } from "react-router-dom";
export default function CaregiverServices() {
  return (
    <section className="container-jivaa section-jivaa" id="caregiver-services">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-teal">
          Compassionate care at home
        </p>
        <h2 className="mt-2 font-heading text-3xl font-bold">
          Find the Right Caregiver
        </h2>
        <p className="mt-2 text-slate-600">
          Care requests are reviewed through Jivaa's verification and matching
          process.
        </p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {[
          {
            title: "Hire a Nanny",
            subtitle: "Infant & Child Care",
            text: "Support for daily child supervision, routines, and age-appropriate activities.",
            emoji: "🧸",
            bg: "bg-[#F0EAFB]",
            path: "/caregivers/nanny",
            button: "Find a Nanny",
          },
          {
            title: "Hire an Elderly Attendant",
            subtitle: "Senior Home Care",
            text: "Companionship, mobility support, and non-medical daily assistance.",
            emoji: "🤝",
            bg: "bg-[#E4F4ED]",
            path: "/caregivers/elderly",
            button: "Find an Attendant",
          },
        ].map((c) => (
          <article key={c.title} className={`${c.bg} rounded-card p-6 md:p-9`}>
            <div className="text-6xl" aria-hidden="true">
              {c.emoji}
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-teal">
              {c.subtitle}
            </p>
            <h3 className="mt-2 font-heading text-2xl font-semibold">
              {c.title}
            </h3>
            <p className="mt-3 text-slate-700">{c.text}</p>
            <Link to={c.path} className="btn-primary mt-6">
              {c.button}
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
