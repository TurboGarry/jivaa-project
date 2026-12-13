import {
  ShieldCheck,
  HeartHandshake,
  PackageCheck,
  Headset,
} from "lucide-react";
import { trust } from "../../data/mockData";
const icons = { ShieldCheck, HeartHandshake, PackageCheck, Headset };
export default function TrustHighlights() {
  return (
    <section className="container-jivaa pb-10" aria-label="Why choose Jivaa">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {trust.map((t, i) => {
          const Icon = icons[t.icon];
          return (
            <article key={t.title} className="card-jivaa p-4 md:p-6">
              <span
                className={`mb-3 inline-flex rounded-xl p-3 ${i % 2 ? "bg-purple-50" : "bg-green-50"}`}
              >
                <Icon className="text-teal" />
              </span>
              <h2 className="font-heading text-sm font-semibold md:text-base">
                {t.title}
              </h2>
              <p className="mt-2 text-xs text-slate-600 md:text-sm">
                {t.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
