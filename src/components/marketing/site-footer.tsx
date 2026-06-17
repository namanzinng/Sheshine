import Link from "next/link";
import { Logo } from "@/components/ui/logo";

const groups = [
  {
    title: "Platform",
    links: [
      { label: "Mentor Dashboard", href: "/dashboard/mentor" },
      { label: "Mentee Dashboard", href: "/dashboard/mentee" },
      { label: "Admin & Analytics", href: "/dashboard/admin" },
      { label: "Discover Mentors", href: "/discover" },
    ],
  },
  {
    title: "Journey",
    links: [
      { label: "Mentor Onboarding", href: "/onboarding/mentor" },
      { label: "Mentee Onboarding", href: "/onboarding/mentee" },
      { label: "Sessions", href: "/sessions" },
      { label: "Program Closure", href: "/closure" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-aurora-dark text-white/80">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              A women-only mentorship ecosystem helping aspiring professionals lead, grow & shine
              alongside the women who walked the path first.
            </p>
          </div>
          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold text-white">{g.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-white/65 transition-colors hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} She Shine. Empowering Women to Lead, Grow & Shine.</span>
          <span>A Black Box leadership initiative · Prototype</span>
        </div>
      </div>
    </footer>
  );
}
