// components/Footer.jsx

import { Link } from "react-router-dom";

const links = [
  { label: "Home", href: "/" },
  { label: "Book your stay", href: "/rooms" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 w-full border-t border-[#533416]/20 bg-[#fcf7f0]">
      <div className="w-full px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="font-brand text-2xl font-bold text-[#533416]">
              Coconut Boutique Stays
            </h2>
            <p className="mt-3 text-[#533416]">
              Thoughtfully designed rooms, personal service and a calm escape.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-[#607938]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    style={{ color: "#533416", textDecoration: "none" }}
                    className="hover:opacity-70 transition"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-medium uppercase tracking-widest text-[#607938]">
              Contact
            </h3>
            {/* Replace with your real details */}
            <ul className="mt-3 space-y-2 text-[#533416]">
              <li>Address line, City</li>
              <li>+00 000 000 000</li>
              <li>info@example.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#533416]/20 pt-6 text-sm text-[#607938]">
          © {year} Coconut Boutique Stays. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
