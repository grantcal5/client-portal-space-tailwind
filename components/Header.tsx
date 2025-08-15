
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const isProjects = pathname?.startsWith("/projects");
  return (
    <header className="mb-6 flex items-center justify-between">
      <Link href="/projects" className="text-xl font-semibold tracking-tight">Client Portal</Link>
      <nav className="text-sm">
        <Link href="/projects" className={`rounded-md px-3 py-2 ${isProjects ? "bg-slate-100 font-medium" : "hover:bg-slate-50"}`}>Projects</Link>
      </nav>
    </header>
  );
}
