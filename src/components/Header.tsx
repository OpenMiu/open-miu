"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Search,
  Menu,
  X,
  Github,
  LogOut,
  User,
  ChevronDown,
  Settings,
  BookOpen,
} from "lucide-react";

export default function Header() {
  const { data: session, status } = useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/explore?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="h-12 bg-[var(--background-tertiary)] border-b border-[var(--border)] flex items-center px-4 justify-between sticky top-0 z-50">
      {/* Left Section - Logo and Navigation */}
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center">
            <span className="text-white font-bold text-sm">OM</span>
          </div>
          <span className="font-semibold text-[var(--foreground)] hidden sm:block">
            OpenMiu
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/explore"
            className="px-3 py-1.5 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
          >
            Explore
          </Link>
          <Link
            href="/learn"
            className="px-3 py-1.5 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
          >
            Learn
          </Link>
          {session && (
            <Link
              href="/dashboard"
              className="px-3 py-1.5 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
            >
              Dashboard
            </Link>
          )}
        </nav>
      </div>

      {/* Center Section - Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4 hidden sm:block">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--foreground-muted)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search repositories, topics, or languages..."
            className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-md py-1.5 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:border-[var(--input-focus-border)] focus:outline-none transition-colors"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:inline-flex items-center gap-1 px-1.5 py-0.5 text-xs text-[var(--foreground-muted)] bg-[var(--background-secondary)] border border-[var(--border)] rounded">
            ⌘K
          </kbd>
        </div>
      </form>

      {/* Right Section - Auth & Mobile Menu */}
      <div className="flex items-center gap-2">
        {status === "loading" ? (
          <div className="w-8 h-8 rounded-full bg-[var(--sidebar-hover)] animate-pulse" />
        ) : session ? (
          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-2 p-1 rounded hover:bg-[var(--sidebar-hover)] transition-colors"
            >
              {session.user?.image ? (
                <Image
                  src={session.user.image}
                  alt={session.user.name || "User"}
                  width={28}
                  height={28}
                  className="rounded-full"
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-[var(--accent)] flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
              <ChevronDown className="w-3 h-3 text-[var(--foreground-muted)]" />
            </button>

            {isProfileOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setIsProfileOpen(false)}
                />
                <div className="absolute right-0 top-full mt-1 w-56 bg-[var(--sidebar-bg)] border border-[var(--border)] rounded-md shadow-lg z-50 py-1 animate-fade-in">
                  <div className="px-3 py-2 border-b border-[var(--border)]">
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      {session.user?.name}
                    </p>
                    <p className="text-xs text-[var(--foreground-muted)]">
                      {session.user?.email}
                    </p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <BookOpen className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <Link
                    href="/settings"
                    className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] transition-colors"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <Settings className="w-4 h-4" />
                    Settings
                  </Link>
                  <div className="border-t border-[var(--border)] mt-1 pt-1">
                    <button
                      onClick={() => signOut()}
                      className="flex items-center gap-2 px-3 py-2 text-sm text-[var(--error)] hover:bg-[var(--sidebar-hover)] w-full transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : (
          <button
            onClick={() => signIn("github")}
            className="flex items-center gap-2 px-3 py-1.5 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white text-sm font-medium rounded transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">Sign in with GitHub</span>
            <span className="sm:hidden">Sign in</span>
          </button>
        )}

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 hover:bg-[var(--sidebar-hover)] rounded transition-colors"
        >
          {isMenuOpen ? (
            <X className="w-5 h-5 text-[var(--foreground)]" />
          ) : (
            <Menu className="w-5 h-5 text-[var(--foreground)]" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-12 left-0 right-0 bg-[var(--sidebar-bg)] border-b border-[var(--border)] md:hidden animate-fade-in">
          <nav className="p-4 flex flex-col gap-2">
            <form onSubmit={handleSearch} className="mb-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--foreground-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-md py-2 pl-9 pr-4 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:border-[var(--input-focus-border)] focus:outline-none"
                />
              </div>
            </form>
            <Link
              href="/explore"
              className="px-3 py-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Explore
            </Link>
            <Link
              href="/learn"
              className="px-3 py-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Learn
            </Link>
            {session && (
              <Link
                href="/dashboard"
                className="px-3 py-2 text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
