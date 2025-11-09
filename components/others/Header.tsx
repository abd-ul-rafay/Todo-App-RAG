"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/components/others/ThemeToggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Header() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);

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

        <div className="flex items-center gap-4">
          {/* Desktop Navigation */}
          {user && (
            <ul className="hidden sm:flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-foreground",
                      pathname === link.href
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          {/* Mobile Menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="sm:hidden">
              <Menu />
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col pt-10">
              <SheetHeader>
                <SheetTitle className="flex items-center justify-between">
                  Menu
                  <ThemeToggle />
                </SheetTitle>
              </SheetHeader>

              {user && (
                <ul className="flex flex-col gap-4 px-4">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "text-sm font-medium transition-colors hover:text-foreground",
                          pathname === link.href
                            ? "text-foreground"
                            : "text-muted-foreground"
                        )}
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
