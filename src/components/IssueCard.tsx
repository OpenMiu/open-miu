"use client";

import { Issue } from "@/types";
import { MessageSquare, Clock, Tag } from "lucide-react";
import Image from "next/image";

interface IssueCardProps {
  issue: Issue;
  repositoryName?: string;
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

// Check if a label indicates beginner-friendly
function isBeginnerFriendlyLabel(name: string): boolean {
  const lowerName = name.toLowerCase();
  return (
    lowerName.includes("good first issue") ||
    lowerName.includes("beginner") ||
    lowerName.includes("easy") ||
    lowerName.includes("starter") ||
    lowerName.includes("first-timers") ||
    lowerName.includes("help wanted")
  );
}

export default function IssueCard({ issue, repositoryName }: IssueCardProps) {
  return (
    <a
      href={issue.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-4 hover:border-[var(--accent)] transition-all duration-200 hover:shadow-lg hover:shadow-[var(--accent)]/5"
    >
      {/* Header */}
      <div className="flex items-start gap-3 mb-2">
        <Image
          src={issue.user.avatar_url}
          alt={issue.user.login}
          width={32}
          height={32}
          className="rounded-full"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-medium text-[var(--foreground)] line-clamp-2 hover:text-[var(--accent)]">
            {issue.title}
          </h3>
          <p className="text-xs text-[var(--foreground-muted)] mt-1">
            {repositoryName && <span className="text-[var(--accent)]">{repositoryName}</span>}
            {repositoryName && " • "}
            #{issue.number} opened {timeAgo(issue.created_at)} by {issue.user.login}
          </p>
        </div>
      </div>

      {/* Labels */}
      {issue.labels.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {issue.labels.map((label) => (
            <span
              key={label.id}
              className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full ${
                isBeginnerFriendlyLabel(label.name)
                  ? "bg-[var(--success)]/20 text-[var(--success)]"
                  : ""
              }`}
              style={
                !isBeginnerFriendlyLabel(label.name)
                  ? {
                      backgroundColor: `#${label.color}20`,
                      color: `#${label.color}`,
                    }
                  : undefined
              }
            >
              <Tag className="w-2.5 h-2.5" />
              {label.name}
            </span>
          ))}
        </div>
      )}

      {/* Footer Stats */}
      <div className="flex items-center gap-4 text-xs text-[var(--foreground-muted)]">
        <span className="flex items-center gap-1">
          <MessageSquare className="w-3.5 h-3.5" />
          {issue.comments} comments
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          {timeAgo(issue.updated_at)}
        </span>
      </div>
    </a>
  );
}
