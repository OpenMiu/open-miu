"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  BookOpen,
  FolderGit2,
  Star,
  GitPullRequest,
  Settings,
  ChevronRight,
  Trophy,
} from "lucide-react";

interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  badge?: number;
}

const mainNavItems: SidebarItem[] = [
  { icon: <Home className="w-4 h-4" />, label: "Home", href: "/" },
  { icon: <Compass className="w-4 h-4" />, label: "Explore", href: "/explore" },
  { icon: <BookOpen className="w-4 h-4" />, label: "Learn", href: "/learn" },
];

const userNavItems: SidebarItem[] = [
  { icon: <FolderGit2 className="w-4 h-4" />, label: "My Repositories", href: "/dashboard" },
  { icon: <Star className="w-4 h-4" />, label: "Saved", href: "/dashboard/saved" },
  { icon: <GitPullRequest className="w-4 h-4" />, label: "Contributions", href: "/dashboard/contributions" },
  { icon: <Trophy className="w-4 h-4" />, label: "Progress", href: "/dashboard/progress" },
];

const bottomNavItems: SidebarItem[] = [
  { icon: <Settings className="w-4 h-4" />, label: "Settings", href: "/settings" },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const NavItem = ({ item }: { item: SidebarItem }) => {
    const isActive = pathname === item.href || pathname.startsWith(item.href + "/");

    return (
      <Link
        href={item.href}
        onClick={onClose}
        className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors group ${
          isActive
            ? "bg-[var(--sidebar-selected)] text-[var(--foreground)]"
            : "text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)]"
        }`}
      >
        <span className={isActive ? "text-[var(--accent)]" : ""}>{item.icon}</span>
        <span className="flex-1">{item.label}</span>
        {item.badge !== undefined && item.badge > 0 && (
          <span className="px-1.5 py-0.5 text-xs bg-[var(--badge-bg)] text-[var(--badge-fg)] rounded-full">
            {item.badge}
          </span>
        )}
        <ChevronRight
          className={`w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ${
            isActive ? "opacity-100" : ""
          }`}
        />
      </Link>
    );
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[var(--sidebar-bg)] border-r border-[var(--border)] flex flex-col transform transition-transform duration-200 lg:transform-none ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo for mobile */}
        <div className="lg:hidden h-12 flex items-center px-4 border-b border-[var(--border)]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
              <span className="text-white font-bold text-sm">OM</span>
            </div>
            <span className="font-semibold text-[var(--foreground)]">OpenMiu</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-6">
          {/* Main Navigation */}
          <div className="space-y-1">
            <p className="px-3 py-1 text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wider">
              Navigation
            </p>
            {mainNavItems.map((item) => (
              <NavItem key={item.href} item={item} />
            ))}
          </div>

          {/* User Section */}
          <div className="space-y-1">
            <p className="px-3 py-1 text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wider">
              Your Space
            </p>
            {userNavItems.map((item) => (
              <NavItem key={item.href} item={item} />
            ))}
          </div>

          {/* Popular Languages */}
          <div className="space-y-1">
            <p className="px-3 py-1 text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wider">
              Popular Languages
            </p>
            <Link
              href="/explore?language=javascript"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
            >
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              JavaScript
            </Link>
            <Link
              href="/explore?language=typescript"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
            >
              <span className="w-3 h-3 rounded-full bg-blue-500" />
              TypeScript
            </Link>
            <Link
              href="/explore?language=python"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
            >
              <span className="w-3 h-3 rounded-full bg-green-500" />
              Python
            </Link>
            <Link
              href="/explore?language=rust"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
            >
              <span className="w-3 h-3 rounded-full bg-orange-500" />
              Rust
            </Link>
            <Link
              href="/explore?language=go"
              className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
            >
              <span className="w-3 h-3 rounded-full bg-cyan-400" />
              Go
            </Link>
          </div>
        </nav>

        {/* Bottom Section */}
        <div className="p-3 border-t border-[var(--border)]">
          {bottomNavItems.map((item) => (
            <NavItem key={item.href} item={item} />
          ))}
        </div>
      </aside>
    </>
  );
}
