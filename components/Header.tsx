"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const pathname = usePathname();
  const { user } = useAuth();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Profile", href: "/profile" },
  ];

  return (
    <header className="w-full border-b">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-4 py-5">
        <Link href="/" className="text-2xl font-bold tracking-wide">
          Todo App
        </Link>

        {user && (
          <div className="flex items-center gap-6">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-white/80",
                      pathname === link.href ? "text-white" : "text-white/60"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
