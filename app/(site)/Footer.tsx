import Link from "next/link";
import { MAIN_NAV_LINKS, UTILITY_NAV_LINKS } from "@/lib/categories";

const SOCIAL_ICONS = [
  {
    label: "Facebook",
    path: "M22 12a10 10 0 1 0-11.5 9.9v-7H8v-2.9h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6v1.9H16l-.4 2.9h-2.1v7A10 10 0 0 0 22 12Z",
  },
  {
    label: "Instagram",
    path: "M12 2c2.7 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.76 1.15.55.55.9 1.1 1.15 1.76.25.64.42 1.37.47 2.43C21.99 8.94 22 9.3 22 12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.9 4.9 0 0 1-1.15 1.76 4.9 4.9 0 0 1-1.76 1.15c-.64.25-1.37.42-2.43.47C15.06 21.99 14.7 22 12 22s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.9 4.9 0 0 1-1.76-1.15 4.9 4.9 0 0 1-1.15-1.76c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.7 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.15-1.76a4.9 4.9 0 0 1 1.76-1.15c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.3 2 12 2Zm0 3.5A6.5 6.5 0 1 0 12 18.5 6.5 6.5 0 0 0 12 5.5Zm0 2A4.5 4.5 0 1 1 12 16.5 4.5 4.5 0 0 1 12 7.5ZM18 5.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z",
  },
  {
    label: "TikTok",
    path: "M16.5 2h-3.2v13.4a2.6 2.6 0 1 1-2-2.53V9.7a5.7 5.7 0 1 0 5.2 5.68V8.4a7.6 7.6 0 0 0 4.5 1.5V6.7a4.4 4.4 0 0 1-4.5-4.7Z",
  },
  {
    label: "X",
    path: "M18.9 2h3l-6.6 7.5L23 22h-6.1l-4.8-6.3L6.6 22H3.6l7-8-7.6-10h6.2l4.3 5.8L18.9 2Z",
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
        <div className="col-span-2">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="bg-papare-red text-white font-extrabold text-lg px-3 py-1.5 rounded-md">
              Papare
            </span>
            <span className="font-extrabold text-lg text-white">UK</span>
          </Link>
          <p className="text-sm mt-3 max-w-xs text-neutral-500">
            A hub for UK school &amp; club sports, Sri Lanka domestic sports, diaspora community
            events, and original sports photography.
          </p>

          <div className="mt-5 space-y-1 text-sm">
            <p>
              Speak to the editor:{" "}
              <a href="mailto:editor@papareuk.co.uk" className="text-neutral-300 hover:text-white">
                editor@papareuk.co.uk
              </a>
            </p>
            <p>
              General enquiries:{" "}
              <a href="mailto:info@papareuk.co.uk" className="text-neutral-300 hover:text-white">
                info@papareuk.co.uk
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3 mt-5">
            {SOCIAL_ICONS.map((icon) => (
              <a
                key={icon.label}
                href="#"
                aria-label={icon.label}
                className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-papare-red flex items-center justify-center transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-neutral-300">
                  <path d={icon.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-white text-sm font-semibold mb-3">Sports</p>
          <ul className="space-y-2 text-sm">
            {MAIN_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-white text-sm font-semibold mb-3">Sections</p>
          <ul className="space-y-2 text-sm">
            {UTILITY_NAV_LINKS.map((link) => (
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
