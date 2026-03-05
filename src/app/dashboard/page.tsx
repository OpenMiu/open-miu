"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Header, Footer, Sidebar, RepositoryCard } from "@/components";
import { Repository } from "@/types";
import {
  FolderGit2,
  Star,
  GitPullRequest,
  Trophy,
  Plus,
  Loader2,
  AlertCircle,
  Search,
  RefreshCw,
} from "lucide-react";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRepos, setUserRepos] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [repoUrl, setRepoUrl] = useState("");
  const [addingRepo, setAddingRepo] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  useEffect(() => {
    if (session?.accessToken) {
      fetchUserRepos();
    }
  }, [session]);

  const fetchUserRepos = async () => {
    if (!session?.accessToken) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("https://api.github.com/user/repos?per_page=30&sort=updated", {
        headers: {
          Authorization: `Bearer ${session.accessToken}`,
          Accept: "application/vnd.github.v3+json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch repositories");
      }

      const data = await response.json();
      setUserRepos(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const addRepository = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl.trim()) return;

    setAddingRepo(true);

    try {
      // Extract owner/repo from URL
      const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
      if (!match) {
        throw new Error("Invalid GitHub repository URL");
      }

      const [, owner, repo] = match;
      const response = await fetch(
        `https://api.github.com/repos/${owner}/${repo.replace(".git", "")}`,
        {
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Repository not found");
      }

      const data = await response.json();
      
      // Navigate to the repository detail page
      router.push(`/repo/${data.full_name}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setAddingRepo(false);
      setRepoUrl("");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
        <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" />
      </div>
    );
  }

  if (!session) {
    return null;
  }

  const stats = [
    {
      icon: <FolderGit2 className="w-5 h-5" />,
      label: "Your Repos",
      value: userRepos.length,
      color: "text-[var(--accent)]",
    },
    {
      icon: <Star className="w-5 h-5" />,
      label: "Total Stars",
      value: userRepos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
      color: "text-[var(--warning)]",
    },
    {
      icon: <GitPullRequest className="w-5 h-5" />,
      label: "Open Issues",
      value: userRepos.reduce((sum, repo) => sum + repo.open_issues_count, 0),
      color: "text-[var(--success)]",
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      label: "Contributions",
      value: "—",
      color: "text-[var(--info)]",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <div className="flex flex-1">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Welcome Section */}
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">
                Welcome back, {session.user?.name?.split(" ")[0] || "Developer"}!
              </h1>
              <p className="text-[var(--foreground-muted)]">
                Here&apos;s an overview of your open source journey
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-4"
                >
                  <div className={`${stat.color} mb-2`}>{stat.icon}</div>
                  <p className="text-2xl font-bold text-[var(--foreground)]">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Add Repository Section */}
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Add Repository to Explore
              </h2>
              <form onSubmit={addRepository} className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--foreground-muted)]" />
                  <input
                    type="text"
                    value={repoUrl}
                    onChange={(e) => setRepoUrl(e.target.value)}
                    placeholder="Paste GitHub repository URL (e.g., https://github.com/owner/repo)"
                    className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg py-2.5 pl-10 pr-4 text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:border-[var(--input-focus-border)] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={addingRepo || !repoUrl.trim()}
                  className="flex items-center gap-2 px-4 py-2 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                >
                  {addingRepo ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  Add
                </button>
              </form>
              {error && (
                <p className="mt-2 text-sm text-[var(--error)] flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </p>
              )}
            </div>

            {/* Your Repositories */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[var(--foreground)]">
                  Your Repositories
                </h2>
                <button
                  onClick={fetchUserRepos}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
              </div>

              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 text-[var(--accent)] animate-spin" />
                </div>
              ) : userRepos.length === 0 ? (
                <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-8 text-center">
                  <FolderGit2 className="w-12 h-12 text-[var(--foreground-muted)] mx-auto mb-4" />
                  <p className="text-[var(--foreground-muted)]">
                    No repositories found. Create your first repository on GitHub!
                  </p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {userRepos.slice(0, 6).map((repo) => (
                    <RepositoryCard key={repo.id} repository={repo} showActions={false} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}
