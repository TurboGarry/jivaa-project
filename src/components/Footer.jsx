import { Link } from "react-router-dom";
const groups = [
  [
    "Shop Essentials",
    [
      ["Baby Care", "/shop/baby"],
      ["Adult Care", "/shop/adult"],
      ["Featured Products", "/#featured-products"],
      ["My Cart", "/cart"],
    ],
  ],
  [
    "Care Services",
    [
      ["Hire a Nanny", "/caregivers/nanny"],
      ["Hire an Attendant", "/caregivers/elderly"],
      ["Become a Caregiver", "/caregiver/register"],
      ["Request Support", "/contact"],
    ],
  ],
  [
    "Company",
    [
      ["Home", "/"],
      ["About Jivaa", "/about"],
      ["How It Works", "/#how-it-works"],
      ["Contact Us", "/contact"],
    ],
  ],
  [
    "Help & Policies",
    [
      ["FAQs", "/faq"],
      ["Privacy Policy", "/privacy"],
      ["Terms of Service", "/terms"],
      ["Returns & Refunds", "/returns"],
      ["Caregiver Policies", "/caregiver-policy"],
    ],
  ],
];
export default function Footer() {
  return (
    <footer className="bg-deep py-14 text-white">
      <div className="container-jivaa">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_3fr]">
          <div>
            <Link to="/" className="font-heading text-3xl font-bold">
              Jivaa<span className="text-mint">.</span>
            </Link>
            <p className="mt-2 text-sm text-[#B6E4D8]">
              Caring for Every Generation.
            </p>
            <p className="mt-4 max-w-xs text-sm text-slate-300">
              Everyday essentials and caregiver services, brought together with
              care.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-7 md:grid-cols-4">
            {groups.map(([title, links]) => (
              <div key={title}>
                <h2 className="mb-4 font-heading text-sm font-semibold text-lavender">
                  {title}
                </h2>
                <ul className="space-y-3">
                  {links.map(([label, path]) => (
                    <li key={path}>
                      <Link
                        className="text-sm text-slate-200 hover:text-mint"
                        to={path}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 border-t border-white/20 pt-6 text-xs text-slate-300">
          © {new Date().getFullYear()} Jivaa. All rights reserved. · Support
          contact details will be added when confirmed.
        </div>
      </div>
    </footer>
  );
}
