"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navItems, siteConfig, socialLinks } from "@/data/portfolio";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-border-subtle/70 bg-bg-main/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-text-main"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-border-subtle bg-bg-secondary font-mono text-xs font-semibold text-accent-primary transition-colors group-hover:border-accent-primary/60">
            HP
          </span>
          <span className="font-mono text-sm text-text-main">
            {siteConfig.name}
          </span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-3">
          <nav aria-label="Primary" className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors duration-150 ${
                    isActive
                      ? "border border-border-subtle/80 bg-bg-secondary text-accent-primary"
                      : "border border-transparent text-text-muted hover:text-text-main"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="h-5 w-px bg-border-subtle/80" aria-hidden="true" />

          <div className="flex items-center gap-1.5">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-bg-secondary text-text-muted transition-colors duration-150 hover:border-accent-primary/60 hover:text-accent-primary"
              >
                <SocialIcon platform={social.platform} className="h-4 w-4" />
              </a>
            ))}
            <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-border-subtle bg-bg-secondary p-2 text-text-muted transition-colors hover:border-accent-primary/60 hover:text-text-main"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border-subtle/80 bg-bg-main px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-md px-3 py-2 text-sm transition-colors duration-150 ${
                      isActive
                        ? "bg-bg-secondary text-accent-primary"
                        : "text-text-muted hover:bg-bg-secondary/60 hover:text-text-main"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 flex items-center gap-2 border-t border-border-subtle/70 pt-4">
            {socialLinks.map((social) => (
              <a
                key={social.platform}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-bg-secondary px-3 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-accent-primary/60 hover:text-accent-primary"
              >
                <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
                {social.label}
              </a>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
