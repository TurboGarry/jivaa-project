import { Link } from "react-router-dom";
import { categories } from "../../data/mockData";
export default function ShopByCategory() {
  return (
    <section className="container-jivaa section-jivaa" id="categories">
      <p className="text-xs font-bold uppercase tracking-widest text-teal">
        Essentials for every generation
      </p>
      <h2 className="mt-2 font-heading text-3xl font-bold">Shop by Category</h2>
      <p className="mt-2 text-slate-600">
        Thoughtfully selected essentials for little ones and loved ones.
      </p>
      {[
        ["baby", "Baby Care Essentials", "bg-[#F0EAFB]"],
        ["adult", "Adult Care Essentials", "bg-[#E4F4ED]"],
      ].map(([key, title, bg]) => (
        <div key={key} className="mt-9">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-heading text-xl font-semibold">{title}</h3>
            <Link
              to={`/shop/${key}`}
              className="font-semibold text-teal underline"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {categories[key].map((c) => (
              <Link
                to={`/shop/${key}/${c.slug}`}
                key={c.slug}
                className={`${bg} rounded-card p-5 text-center hover:-translate-y-1 hover:shadow-soft`}
              >
                <div className="mb-3 text-5xl" aria-hidden="true">
                  {c.emoji}
                </div>
                <span className="font-semibold">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
