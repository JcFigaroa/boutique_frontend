import { useState } from "react";

import { Link } from "react-router-dom";

const links = [
  { label: "Home", href: "/" },
  { label: "Book your stay", href: "/rooms" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#fcf7f0]/95 backdrop-blur border-b border-[#533416]/20">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            to="/"
            className="font-brand text-3xl font-bold text-[#533416] no-underline hover:text-[#533416]"
            style={{ color: "#533416", textDecoration: "none" }}
          >
            Coconut Boutique Stays
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                style={{
                  color: link.label === "Book your stay" ? "#ffffff" : "#607938",
                  textDecoration: "none",
                }}
                className={
                  link.label === "Book your stay"
                    ? "rounded-full bg-[#607938] px-5 py-2 font-script text-xl text-white no-underline hover:bg-[#607938]/90 transition"
                    : "font-script text-2xl text-[#607938] no-underline hover:opacity-80 transition"
                }
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-2xl leading-none text-[#607938]"
            aria-label="Toggle menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[#533416]/20 bg-[#EEDFC7] px-4 py-3 space-y-2">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              onClick={() => setOpen(false)}
              style={{ color: "#607938", textDecoration: "none" }}
              className="block rounded-md px-3 py-2 font-script text-2xl no-underline text-[#607938] hover:bg-[#607938]/10 hover:text-[#607938]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
