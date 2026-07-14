import Link from "next/link";
import { NAV_LINKS } from "@/lib/categories";

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
        <div className="col-span-2 sm:col-span-1">
          <p className="text-white font-extrabold text-lg">
            Papare <span className="text-red-600">UK</span>
          </p>
          <p className="text-xs mt-2 text-neutral-500">
            School & club sports, Sri Lanka sports, and UK diaspora sports culture.
          </p>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-3">Sections</p>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.slice(0, 4).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-3">More</p>
          <ul className="space-y-2 text-sm">
            {NAV_LINKS.slice(4).map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-900 text-center text-xs py-4 text-neutral-600">
        © {new Date().getFullYear()} Papare UK. All rights reserved.
      </div>
    </footer>
  );
}
