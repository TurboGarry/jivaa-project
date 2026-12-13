import { Link, useLocation } from "react-router-dom";
export default function PlaceholderPage() {
  const { pathname } = useLocation();
  return (
    <main className="container-jivaa min-h-[45vh] py-20">
      <h1 className="font-heading text-3xl font-bold">
        Page under development
      </h1>
      <p className="mt-4 text-slate-600">
        The <code>{pathname}</code> page is planned but not implemented in this
        homepage starter.
      </p>
      <Link className="btn-primary mt-6" to="/">
        Back to homepage
      </Link>
    </main>
  );
}
