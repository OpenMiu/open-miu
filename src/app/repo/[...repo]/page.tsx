"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Header, Footer, IssueCard } from "@/components";
import { Repository, Issue } from "@/types";
import Image from "next/image";
import Link from "next/link";
import {
  Star,
  GitFork,
  Eye,
  AlertCircle,
  ExternalLink,
  BookOpen,
  FileText,
  GitPullRequest,
  Users,
  Calendar,
  Loader2,
  ArrowLeft,
  Code,
  Scale,
  Home,
  Tag,
} from "lucide-react";

// Language colors
const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  "C++": "#f34b7d",
  Ruby: "#701516",
  PHP: "#4F5D95",
};

function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
  if (num >= 1000) return (num / 1000).toFixed(1) + "K";
  return num.toString();
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function RepositoryPage() {
  const params = useParams();
  const fullName = Array.isArray(params.repo)
    ? params.repo.join("/")
    : params.repo?.toString() || "";

  const [repository, setRepository] = useState<Repository | null>(null);
  const [readme, setReadme] = useState<string | null>(null);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "issues" | "readme">("overview");

  useEffect(() => {
    if (fullName) {
      fetchRepository();
    }
  }, [fullName]);

  const fetchRepository = async () => {
    setLoading(true);
    setError(null);

    try {
      // Fetch repository info
      const repoResponse = await fetch(`https://api.github.com/repos/${fullName}`, {
        headers: {
          Accept: "application/vnd.github.v3+json",
        },
      });

      if (!repoResponse.ok) {
        throw new Error("Repository not found");
      }

      const repoData = await repoResponse.json();
      setRepository(repoData);

      // Fetch good first issues
      const issuesResponse = await fetch(
        `https://api.github.com/repos/${fullName}/issues?labels=good+first+issue&state=open&per_page=10`,
        {
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (issuesResponse.ok) {
        const issuesData = await issuesResponse.json();
        setIssues(issuesData);
      }

      // Fetch README
      const readmeResponse = await fetch(
        `https://api.github.com/repos/${fullName}/readme`,
        {
          headers: {
            Accept: "application/vnd.github.v3.raw",
          },
        }
      );

      if (readmeResponse.ok) {
        const readmeText = await readmeResponse.text();
        setReadme(readmeText);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)]">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !repository) {
    return (
      <div className="min-h-screen flex flex-col bg-[var(--background)]">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center p-4">
          <AlertCircle className="w-16 h-16 text-[var(--error)] mb-4" />
          <h1 className="text-xl font-semibold text-[var(--foreground)] mb-2">
            Repository Not Found
          </h1>
          <p className="text-[var(--foreground-muted)] mb-6">
            {error || "The repository you're looking for doesn't exist."}
          </p>
          <Link
            href="/explore"
            className="flex items-center gap-2 px-4 py-2 bg-[var(--button-primary)] text-white rounded-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Explore
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const languageColor = repository.language
    ? languageColors[repository.language] || "#858585"
    : "#858585";

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1">
        {/* Repository Header */}
        <div className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-4 py-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-[var(--foreground-muted)] mb-4">
              <Link href="/explore" className="hover:text-[var(--foreground)]">
                Explore
              </Link>
              <span>/</span>
              <span className="text-[var(--foreground)]">{repository.full_name}</span>
            </div>

            {/* Title */}
            <div className="flex items-start gap-4 mb-6">
              <Image
                src={repository.owner.avatar_url}
                alt={repository.owner.login}
                width={64}
                height={64}
                className="rounded-lg"
              />
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-[var(--foreground)] flex items-center gap-2">
                  {repository.name}
                  <a
                    href={repository.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </h1>
                <p className="text-[var(--foreground-muted)] mt-1">
                  {repository.description || "No description provided"}
                </p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="flex items-center gap-1.5 text-[var(--foreground-muted)]">
                <Star className="w-4 h-4" />
                <span className="font-medium text-[var(--foreground)]">
                  {formatNumber(repository.stargazers_count)}
                </span>
                stars
              </span>
              <span className="flex items-center gap-1.5 text-[var(--foreground-muted)]">
                <GitFork className="w-4 h-4" />
                <span className="font-medium text-[var(--foreground)]">
                  {formatNumber(repository.forks_count)}
                </span>
                forks
              </span>
              <span className="flex items-center gap-1.5 text-[var(--foreground-muted)]">
                <Eye className="w-4 h-4" />
                <span className="font-medium text-[var(--foreground)]">
                  {formatNumber(repository.watchers_count)}
                </span>
                watching
              </span>
              <span className="flex items-center gap-1.5 text-[var(--foreground-muted)]">
                <AlertCircle className="w-4 h-4" />
                <span className="font-medium text-[var(--foreground)]">
                  {formatNumber(repository.open_issues_count)}
                </span>
                issues
              </span>
              {repository.language && (
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: languageColor }}
                  />
                  <span className="text-[var(--foreground)]">{repository.language}</span>
                </span>
              )}
            </div>

            {/* Topics */}
            {repository.topics && repository.topics.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {repository.topics.map((topic) => (
                  <Link
                    key={topic}
                    href={`/explore?topic=${topic}`}
                    className="px-2.5 py-1 text-xs bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/20 rounded-full transition-colors"
                  >
                    {topic}
                  </Link>
                ))}
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-1 mt-6 border-b border-[var(--border)] -mb-px">
              {[
                { id: "overview", label: "Overview", icon: <BookOpen className="w-4 h-4" /> },
                {
                  id: "issues",
                  label: `Good First Issues (${issues.length})`,
                  icon: <Tag className="w-4 h-4" />,
                },
                { id: "readme", label: "README", icon: <FileText className="w-4 h-4" /> },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
                    activeTab === tab.id
                      ? "text-[var(--accent)] border-[var(--accent)]"
                      : "text-[var(--foreground-muted)] border-transparent hover:text-[var(--foreground)] hover:border-[var(--border)]"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-4 py-8">
          {activeTab === "overview" && (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Quick Start */}
                <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6">
                  <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                    <Code className="w-5 h-5" />
                    Quick Start
                  </h2>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-[var(--foreground-muted)] mb-2">
                        Clone this repository:
                      </p>
                      <code className="block bg-[var(--background-tertiary)] px-4 py-2 rounded text-sm text-[var(--foreground)] overflow-x-auto">
                        git clone {repository.clone_url}
                      </code>
                    </div>
                  </div>
                </div>

                {/* Good First Issues Preview */}
                {issues.length > 0 && (
                  <div>
                    <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                      <Tag className="w-5 h-5 text-[var(--success)]" />
                      Good First Issues
                    </h2>
                    <div className="space-y-3">
                      {issues.slice(0, 3).map((issue) => (
                        <IssueCard key={issue.id} issue={issue} />
                      ))}
                    </div>
                    {issues.length > 3 && (
                      <button
                        onClick={() => setActiveTab("issues")}
                        className="mt-4 text-sm text-[var(--accent)] hover:underline"
                      >
                        View all {issues.length} issues →
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* About */}
                <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-5">
                  <h3 className="font-semibold text-[var(--foreground)] mb-4">About</h3>
                  <div className="space-y-3 text-sm">
                    {repository.homepage && (
                      <a
                        href={repository.homepage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[var(--accent)] hover:underline"
                      >
                        <Home className="w-4 h-4" />
                        {repository.homepage.replace(/https?:\/\//, "")}
                      </a>
                    )}
                    <div className="flex items-center gap-2 text-[var(--foreground-muted)]">
                      <Calendar className="w-4 h-4" />
                      Created {formatDate(repository.created_at)}
                    </div>
                    <div className="flex items-center gap-2 text-[var(--foreground-muted)]">
                      <GitPullRequest className="w-4 h-4" />
                      Default branch: <code>{repository.default_branch}</code>
                    </div>
                    {repository.license && (
                      <div className="flex items-center gap-2 text-[var(--foreground-muted)]">
                        <Scale className="w-4 h-4" />
                        {repository.license.name}
                      </div>
                    )}
                  </div>
                </div>

                {/* Owner */}
                <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-5">
                  <h3 className="font-semibold text-[var(--foreground)] mb-4">Owner</h3>
                  <a
                    href={repository.owner.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 hover:bg-[var(--sidebar-hover)] p-2 -m-2 rounded transition-colors"
                  >
                    <Image
                      src={repository.owner.avatar_url}
                      alt={repository.owner.login}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div>
                      <p className="font-medium text-[var(--foreground)]">
                        {repository.owner.login}
                      </p>
                      <p className="text-xs text-[var(--foreground-muted)]">View profile</p>
                    </div>
                  </a>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <a
                    href={repository.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    View on GitHub
                  </a>
                  <a
                    href={`${repository.html_url}/fork`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-[var(--button-secondary)] hover:bg-[var(--button-secondary-hover)] text-[var(--foreground)] font-medium rounded-lg transition-colors"
                  >
                    <GitFork className="w-4 h-4" />
                    Fork Repository
                  </a>
                </div>
              </div>
            </div>
          )}

          {activeTab === "issues" && (
            <div>
              <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6">
                Good First Issues ({issues.length})
              </h2>
              {issues.length === 0 ? (
                <div className="text-center py-12">
                  <AlertCircle className="w-12 h-12 text-[var(--foreground-muted)] mx-auto mb-4" />
                  <p className="text-[var(--foreground-muted)]">
                    No good first issues found. Check back later!
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {issues.map((issue) => (
                    <IssueCard key={issue.id} issue={issue} />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "readme" && (
            <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6">
              {readme ? (
                <div className="prose prose-invert max-w-none">
                  <pre className="whitespace-pre-wrap text-sm text-[var(--foreground-muted)] font-mono">
                    {readme}
                  </pre>
                </div>
              ) : (
                <p className="text-[var(--foreground-muted)]">No README found.</p>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
