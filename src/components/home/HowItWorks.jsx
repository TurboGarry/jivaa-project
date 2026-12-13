import { useState } from "react";
import {
  ClipboardList,
  ShieldCheck,
  Users,
  HeartHandshake,
  Search,
  ShoppingCart,
  CreditCard,
  PackageCheck,
} from "lucide-react";
import { processes } from "../../data/mockData";
const icons = {
  ClipboardList,
  ShieldCheck,
  Users,
  HeartHandshake,
  Search,
  ShoppingCart,
  CreditCard,
  PackageCheck,
};
export default function HowItWorks() {
  const [tab, setTab] = useState("care");
  return (
    <section className="bg-[#EDF4F0] py-14" id="how-it-works">
      <div className="container-jivaa">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-teal">
            Simple · Transparent · Caring
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold">
            How Jivaa Works
          </h2>
          <p className="mt-2 text-slate-600">
            Two services, one thoughtful experience.
          </p>
        </div>
        <div
          className="mt-7 flex justify-center gap-3"
          role="group"
          aria-label="Choose workflow"
        >
          {[
            ["care", "Hire a Caregiver"],
            ["shop", "Shop Essentials"],
          ].map(([value, label]) => (
            <button
              key={value}
              aria-pressed={tab === value}
              onClick={() => setTab(value)}
              className={`rounded-full px-5 py-3 text-sm font-semibold ${tab === value ? "bg-teal text-white" : "bg-white text-teal"}`}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {processes[tab].map(([icon, title, description], i) => {
            const Icon = icons[icon];
            return (
              <article key={title} className="card-jivaa p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-xl bg-[#E4F4ED] p-3">
                    <Icon className="text-teal" />
                  </span>
                  <span className="font-heading text-xl font-bold text-slate-300">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-4 font-heading font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{description}</p>
              </article>
            );
          })}
        </div>
        <p className="mt-5 text-center text-xs text-slate-600">
          {tab === "care"
            ? "Caregiver placement is subject to verification, suitability, and availability."
            : "Product availability and delivery options are confirmed at checkout."}
        </p>
      </div>
    </section>
  );
}
