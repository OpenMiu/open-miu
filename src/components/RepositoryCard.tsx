"use client";

import { Repository } from "@/types";
import {
  Star,
  GitFork,
  AlertCircle,
  ExternalLink,
  BookOpen,
  Clock,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface RepositoryCardProps {
  repository: Repository;
  showActions?: boolean;
  onSave?: (repo: Repository) => void;
  isSaved?: boolean;
}

// Language colors
const languageColors: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Vue: "#41b883",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Shell: "#89e051",
  Lua: "#000080",
  R: "#198CE7",
};

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + "M";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "K";
  }
  return num.toString();
}

function timeAgo(date: string): string {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) return "just now";
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  if (diffInSeconds < 31536000) return `${Math.floor(diffInSeconds / 2592000)}mo ago`;
  return `${Math.floor(diffInSeconds / 31536000)}y ago`;
}

export default function RepositoryCard({
  repository,
  showActions = true,
  onSave,
  isSaved = false,
}: RepositoryCardProps) {
  const languageColor = repository.language
    ? languageColors[repository.language] || "#858585"
    : "#858585";

  return (
    <div className="group bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-4 hover:border-[var(--accent)] transition-all duration-200 hover:shadow-lg hover:shadow-[var(--accent)]/5">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Image
          src={repository.owner.avatar_url}
          alt={repository.owner.login}
          width={40}
          height={40}
          className="rounded-lg"
        />
        <div className="flex-1 min-w-0">
          <Link
            href={`/repo/${repository.full_name}`}
            className="text-[var(--accent)] hover:underline font-medium text-sm truncate block"
          >
            {repository.full_name}
          </Link>
          <p className="text-xs text-[var(--foreground-muted)] mt-0.5 flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Updated {timeAgo(repository.updated_at)}
          </p>
        </div>
        <a
          href={repository.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--sidebar-hover)] rounded transition-colors opacity-0 group-hover:opacity-100"
          title="View on GitHub"
        >
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Description */}
      <p className="text-sm text-[var(--foreground-muted)] line-clamp-2 mb-3 min-h-[2.5rem]">
        {repository.description || "No description provided"}
      </p>

      {/* Topics */}
      {repository.topics && repository.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {repository.topics.slice(0, 4).map((topic) => (
            <Link
              key={topic}
              href={`/explore?topic=${topic}`}
              className="px-2 py-0.5 text-xs bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)]/20 rounded-full transition-colors"
            >
              {topic}
            </Link>
          ))}
          {repository.topics.length > 4 && (
            <span className="px-2 py-0.5 text-xs text-[var(--foreground-muted)]">
              +{repository.topics.length - 4} more
            </span>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="flex items-center gap-4 text-xs text-[var(--foreground-muted)]">
        {repository.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: languageColor }}
            />
            {repository.language}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5" />
          {formatNumber(repository.stargazers_count)}
        </span>
        <span className="flex items-center gap-1">
          <GitFork className="w-3.5 h-3.5" />
          {formatNumber(repository.forks_count)}
        </span>
        {repository.open_issues_count > 0 && (
          <span className="flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" />
            {formatNumber(repository.open_issues_count)}
          </span>
        )}
      </div>

      {/* Actions */}
      {showActions && (
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-[var(--border)]">
          <Link
            href={`/repo/${repository.full_name}`}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white text-sm font-medium rounded transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            View Details
          </Link>
          {onSave && (
            <button
              onClick={() => onSave(repository)}
              className={`p-2 rounded transition-colors ${
                isSaved
                  ? "bg-[var(--warning)]/20 text-[var(--warning)]"
                  : "bg-[var(--button-secondary)] hover:bg-[var(--button-secondary-hover)] text-[var(--foreground)]"
              }`}
              title={isSaved ? "Remove from saved" : "Save repository"}
            >
              <Star className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
