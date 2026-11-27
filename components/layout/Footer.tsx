"use client";

import { useSyncExternalStore } from "react";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { siteConfig, socialLinks } from "@/data/portfolio";

const emptySubscribe = () => () => {};

function useCurrentYear() {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => null
  );
}

export function Footer() {
  const year = useCurrentYear();

  return (
    <footer className="border-t border-border-subtle/80 bg-bg-main">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-sm text-text-muted sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>Designed &amp; built by {siteConfig.footerName}.</p>

        <div className="flex items-center gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex items-center gap-1.5 text-xs text-text-muted transition-colors hover:text-accent-primary"
            >
              <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
              <span>{social.label}</span>
            </a>
          ))}

          <span className="h-3.5 w-px bg-border-subtle" aria-hidden="true" />

          <p className="font-mono text-xs text-text-muted/80">
            &copy; {year ?? ""}
          </p>
        </div>
      </div>
    </footer>
  );
}
