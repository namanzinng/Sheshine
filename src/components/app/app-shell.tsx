"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  ClipboardCheck,
  Award,
  BarChart3,
  Sparkles,
  Search,
  Bell,
  Menu,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { Logo, LogoMark } from "@/components/ui/logo";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

type Role = "mentee" | "mentor" | "admin";
type NavItem = { label: string; href: string; icon: LucideIcon };

const NAV: Record<Role, { section: string; items: NavItem[] }[]> = {
  mentee: [
    {
      section: "Workspace",
      items: [
        { label: "Dashboard", href: "/dashboard/mentee", icon: LayoutDashboard },
        { label: "My Mentor", href: "/discover", icon: Users },
        { label: "Sessions", href: "/sessions", icon: CalendarDays },
      ],
    },
    {
      section: "Growth",
      items: [
        { label: "Mid Review", href: "/review", icon: ClipboardCheck },
        { label: "Closure", href: "/closure", icon: Award },
      ],
    },
  ],
  mentor: [
    {
      section: "Workspace",
      items: [
        { label: "Dashboard", href: "/dashboard/mentor", icon: LayoutDashboard },
        { label: "My Mentees", href: "/discover", icon: Users },
        { label: "Sessions", href: "/sessions", icon: CalendarDays },
      ],
    },
    {
      section: "Growth",
      items: [
        { label: "Reviews", href: "/review", icon: ClipboardCheck },
        { label: "Closure", href: "/closure", icon: Award },
      ],
    },
  ],
  admin: [
    {
      section: "Overview",
      items: [
        { label: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard },
        { label: "Analytics", href: "/analytics", icon: BarChart3 },
      ],
    },
    {
      section: "Manage",
      items: [
        { label: "Smart Matching", href: "/matching", icon: Sparkles },
        { label: "Mentors", href: "/discover", icon: Users },
        { label: "Sessions", href: "/sessions", icon: CalendarDays },
      ],
    },
  ],
};

const PROFILE: Record<Role, { name: string; role: string }> = {
  mentee: { name: "Ria Sharma", role: "Mentee · Technology" },
  mentor: { name: "Dr. Aanya Mehra", role: "Mentor · VP Engineering" },
  admin: { name: "Sara Khan", role: "HR Administrator" },
};

function roleFromPath(path: string): Role | null {
  if (path.startsWith("/dashboard/mentor")) return "mentor";
  if (path.startsWith("/dashboard/admin")) return "admin";
  if (path.startsWith("/dashboard/mentee")) return "mentee";
  return null;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const pathRole = roleFromPath(pathname);
  const [role, setRole] = useState<Role>(pathRole ?? "mentee");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (pathRole) {
      setRole(pathRole);
      localStorage.setItem("ss-role", pathRole);
    } else {
      const stored = localStorage.getItem("ss-role") as Role | null;
      if (stored) setRole(stored);
    }
  }, [pathRole]);

  useEffect(() => setMobileOpen(false), [pathname]);

  const nav = NAV[role];
  const profile = PROFILE[role];

  const pageTitle = useMemo(() => {
    for (const r of Object.values(NAV)) {
      for (const g of r) {
        const hit = g.items.find((i) => i.href === pathname);
        if (hit) return hit.label;
      }
    }
    return "Dashboard";
  }, [pathname]);

  function switchRole(r: Role) {
    setRole(r);
    localStorage.setItem("ss-role", r);
    router.push(`/dashboard/${r}`);
  }

  const Sidebar = (
    <div className="flex h-full flex-col gap-6 p-5">
      <Link href="/" className="focus-brand w-fit rounded-full">
        <Logo />
      </Link>

      {/* Role switcher */}
      <div>
        <span className="mb-2 block px-1 text-[11px] font-semibold uppercase tracking-wider text-ink-soft/70">
          Viewing as
        </span>
        <div className="grid grid-cols-3 gap-1 rounded-2xl bg-plum/8 p-1">
          {(["mentee", "mentor", "admin"] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => switchRole(r)}
              className={cn(
                "focus-brand relative rounded-xl py-1.5 text-xs font-semibold capitalize transition-colors",
                role === r ? "text-white" : "text-ink-soft hover:text-plum"
              )}
            >
              {role === r && (
                <motion.span
                  layoutId="role-pill"
                  className="absolute inset-0 -z-10 rounded-xl gradient-brand shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {r === "admin" ? "Admin" : r}
            </button>
          ))}
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-6 overflow-y-auto">
        {nav.map((group) => (
          <div key={group.section}>
            <span className="mb-1.5 block px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-soft/70">
              {group.section}
            </span>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "focus-brand group relative flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition-colors",
                      active ? "text-plum-900" : "text-ink-soft hover:bg-plum/6 hover:text-plum"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-2xl glass-strong"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <item.icon
                      className={cn("h-[18px] w-[18px]", active ? "text-purple" : "")}
                    />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User card */}
      <div className="glass rounded-2xl p-3">
        <div className="flex items-center gap-3">
          <Avatar name={profile.name} size="sm" />
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-semibold text-plum-900">{profile.name}</div>
            <div className="truncate text-xs text-ink-soft">{profile.role}</div>
          </div>
          <Link
            href="/login"
            className="focus-brand grid h-8 w-8 place-items-center rounded-xl text-ink-soft hover:bg-plum/8 hover:text-plum"
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="bg-aurora min-h-dvh">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 border-r border-line/60 bg-white/40 backdrop-blur-xl lg:block">
        {Sidebar}
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-plum-900/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed inset-y-0 left-0 z-50 w-72 glass-strong lg:hidden"
            >
              {Sidebar}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="lg:pl-72">
        {/* Topbar */}
        <header className="sticky top-0 z-20 border-b border-line/50 bg-white/55 backdrop-blur-xl">
          <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6">
            <button
              onClick={() => setMobileOpen(true)}
              className="focus-brand grid h-10 w-10 place-items-center rounded-xl text-plum lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <LogoMark className="h-8 w-8 lg:hidden" />
            <div className="hidden lg:block">
              <h1 className="font-display text-xl font-semibold text-plum-900">{pageTitle}</h1>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <div className="relative hidden sm:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft/60" />
                <input
                  placeholder="Search…"
                  className="h-10 w-44 rounded-full border border-line bg-white/60 pl-9 pr-3 text-sm focus:border-purple focus:outline-none focus:ring-4 focus:ring-purple/15 lg:w-56"
                />
              </div>
              <button
                className="focus-brand relative grid h-10 w-10 place-items-center rounded-full bg-white/60 text-plum hover:bg-white"
                aria-label="Notifications"
              >
                <Bell className="h-[18px] w-[18px]" />
                <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-rose-deep ring-2 ring-white" />
              </button>
              <Avatar name={profile.name} size="sm" />
            </div>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
