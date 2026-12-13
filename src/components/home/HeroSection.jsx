import { Link } from "react-router-dom";
export default function HeroSection() {
  return (
    <section
      className="container-jivaa section-jivaa grid gap-5 lg:grid-cols-2"
      aria-label="Care options"
    >
      {[
        {
          title: "Baby Care",
          text: "Little essentials and nurturing support for growing families.",
          bg: "bg-[#F0EAFB]",
          emoji: "🧸",
          shop: "/shop/baby",
          care: "/caregivers/nanny",
          shopLabel: "Shop Baby Essentials",
          careLabel: "Hire a Nanny",
        },
        {
          title: "Elderly Care",
          text: "Everyday essentials and compassionate home-care support.",
          bg: "bg-[#E4F4ED]",
          emoji: "💚",
          shop: "/shop/adult",
          care: "/caregivers/elderly",
          shopLabel: "Shop Adult Essentials",
          careLabel: "Hire an Attendant",
        },
      ].map((c) => (
        <article
          key={c.title}
          className={`${c.bg} overflow-hidden rounded-card p-6 md:p-10`}
        >
          <div className="text-6xl" aria-hidden="true">
            {c.emoji}
          </div>
          <h1 className="mt-6 font-heading text-3xl font-bold md:text-4xl">
            {c.title}
          </h1>
          <p className="mt-3 max-w-md text-slate-700">{c.text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" to={c.shop}>
              {c.shopLabel}
            </Link>
            <Link className="btn-outline" to={c.care}>
              {c.careLabel}
            </Link>
          </div>
        </article>
      ))}
    </section>
  );
}
