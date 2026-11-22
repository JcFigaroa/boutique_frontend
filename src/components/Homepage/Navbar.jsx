import { useState } from "react";

// If you use React Router: import { Link } from "react-router-dom";
// and swap each <a href=...> for <Link to=...>.

const links = [
  { label: "Home", href: "/" },
  { label: "Book your stay", href: "/rooms" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-stone-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="/" className="text-xl font-semibold tracking-tight text-emerald-900">
            Coconut Boutique Stays
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={
                  link.label === "Book your stay"
                    ? "rounded-full bg-emerald-700 px-5 py-2 text-sm font-medium text-white hover:bg-emerald-800 transition"
                    : "text-sm font-medium text-stone-700 hover:text-emerald-700 transition"
                }
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-2xl leading-none text-stone-700"
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-stone-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
