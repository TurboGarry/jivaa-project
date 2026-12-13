export default function AuthShell({ eyebrow = "Welcome to Jivaa", title, description, children }) {
  return <main className="container-jivaa flex min-h-[65vh] items-center justify-center py-12"><section className="w-full max-w-lg"><div className="mb-8 text-center"><p className="text-xs font-bold uppercase tracking-widest text-teal">{eyebrow}</p><h1 className="mt-2 font-heading text-3xl font-bold md:text-4xl">{title}</h1>{description && <p className="mt-3 text-slate-600">{description}</p>}</div>{children}</section></main>;
}
