import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LogOut, Menu, Moon, Search, ShoppingCart, Sun, UserRound, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import useAuth from "../hooks/useAuth";
import { getDashboardPath } from "../utils/roles";
const links = [
  ["Home", "/"],
  ["Baby Care", "/shop/baby"],
  ["Adult Care", "/shop/adult"],
  ["Hire Caregiver", "/caregivers"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count } = useCart();
  const { user, isLoading, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-jivaa">
        <div className="flex min-h-20 items-center gap-4">
          <Link to="/" className="font-heading text-3xl font-bold text-teal">
            Jivaa<span className="text-mint">.</span>
          </Link>
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href =
                "/shop?search=" + encodeURIComponent(query);
            }}
            className="hidden flex-1 md:flex"
          >
            <label htmlFor="search-products" className="sr-only">
              Search products
            </label>
            <input
              id="search-products"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search care essentials..."
              className="w-full rounded-l-full border border-slate-200 bg-cream px-5 py-3"
            />
            <button
              className="rounded-r-full bg-mint px-5 text-teal"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
          </form>
          <div className="ml-auto flex items-center gap-4">
            {!isLoading && (isAuthenticated ? (
              <div className="flex items-center gap-3">
                <Link to="/profile" className="hidden items-center gap-2 text-sm font-semibold text-teal sm:flex" aria-label="Profile"><UserRound size={19} /> Profile</Link>
                <Link to={getDashboardPath(user.role)} className="hidden text-sm font-semibold text-teal md:inline">Dashboard</Link>
                <button onClick={logout} className="hidden items-center gap-1 text-sm font-semibold text-slate-600 sm:flex" aria-label="Log out"><LogOut size={17} /> Log out</button>
              </div>
            ) : <Link to="/login" className="flex items-center gap-1 text-sm font-semibold text-teal" aria-label="Log in"><UserRound size={19} /> <span className="hidden sm:inline">Log in</span></Link>)}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              aria-pressed={isDark}
              className="rounded-full p-2 text-teal hover:bg-[#F0EAFB]"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <Link
              to="/cart"
              aria-label={`Cart with ${count} items`}
              className="relative"
            >
              <ShoppingCart />
              <span className="absolute -right-3 -top-3 rounded-full bg-lavender px-1.5 text-xs font-bold text-teal">
                {count}
              </span>
            </Link>
            <button
              className="md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <nav
          aria-label="Main navigation"
          className={`${open ? "flex" : "hidden"} flex-col gap-3 border-t py-3 md:flex md:flex-row md:justify-center md:gap-10`}
        >
          {links.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `text-sm font-semibold hover:text-mint ${isActive ? "text-teal dark:text-mint" : "text-slate-600"}`
              }
            >
              {name}
            </NavLink>
          ))}
        </nav>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            window.location.href = "/shop?search=" + encodeURIComponent(query);
          }}
          className="flex pb-3 md:hidden"
        >
          <input
            aria-label="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search essentials..."
            className="w-full rounded-l-full border border-slate-200 px-4 py-2"
          />
          <button aria-label="Search" className="rounded-r-full bg-mint px-4">
            <Search />
          </button>
        </form>
      </div>
    </header>
  );
}
