import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="border-b border-neutral-800 bg-neutral-900">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-14">
          <Link href="/admin" className="font-bold">
            Papare <span className="text-red-600">UK</span>{" "}
            <span className="text-neutral-500 font-normal text-sm">Admin</span>
          </Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/admin" className="text-neutral-300 hover:text-white">
              Dashboard
            </Link>
            <Link href="/admin/posts" className="text-neutral-300 hover:text-white">
              Posts
            </Link>
            <Link href="/admin/galleries" className="text-neutral-300 hover:text-white">
              Galleries
            </Link>
            <Link href="/admin/fixtures" className="text-neutral-300 hover:text-white">
              Fixtures
            </Link>
            <Link href="/admin/settings" className="text-neutral-300 hover:text-white">
              Settings
            </Link>
            <Link href="/" className="text-neutral-300 hover:text-white">
              View site
            </Link>
            <LogoutButton />
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
