"use client";

import { Header, Footer } from "@/components";
import Link from "next/link";
import {
  BookOpen,
  GitBranch,
  GitPullRequest,
  MessageSquare,
  Terminal,
  FileText,
  Video,
  ExternalLink,
  CheckCircle,
  Clock,
  Star,
  ArrowRight,
} from "lucide-react";

const guides = [
  {
    id: "getting-started",
    icon: <BookOpen className="w-6 h-6" />,
    title: "Getting Started with Open Source",
    description:
      "Learn what open source is, why it matters, and how to find your first project.",
    duration: "15 min read",
    difficulty: "Beginner",
    topics: ["What is Open Source", "Benefits of Contributing", "Finding Projects"],
  },
  {
    id: "git-basics",
    icon: <GitBranch className="w-6 h-6" />,
    title: "Git & GitHub Basics",
    description:
      "Master the essential Git commands and GitHub workflows for contributing.",
    duration: "30 min read",
    difficulty: "Beginner",
    topics: ["Git Commands", "Branching", "Commits", "GitHub Interface"],
  },
  {
    id: "first-pr",
    icon: <GitPullRequest className="w-6 h-6" />,
    title: "Your First Pull Request",
    description:
      "Step-by-step guide to forking, making changes, and submitting your first PR.",
    duration: "20 min read",
    difficulty: "Beginner",
    topics: ["Forking", "Making Changes", "Pull Request Etiquette"],
  },
  {
    id: "code-review",
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Handling Code Reviews",
    description:
      "Learn how to respond to feedback and iterate on your contributions.",
    duration: "15 min read",
    difficulty: "Intermediate",
    topics: ["Receiving Feedback", "Making Changes", "Communication"],
  },
  {
    id: "cli-tools",
    icon: <Terminal className="w-6 h-6" />,
    title: "Essential CLI Tools",
    description:
      "Command-line tools and tricks that make contributing easier.",
    duration: "25 min read",
    difficulty: "Intermediate",
    topics: ["GitHub CLI", "Git Aliases", "Productivity Tips"],
  },
  {
    id: "best-practices",
    icon: <FileText className="w-6 h-6" />,
    title: "Contribution Best Practices",
    description:
      "Write better code, commits, and documentation that maintainers love.",
    duration: "20 min read",
    difficulty: "Intermediate",
    topics: ["Code Quality", "Commit Messages", "Documentation"],
  },
];

const videos = [
  {
    title: "How to Contribute to Open Source",
    channel: "freeCodeCamp",
    duration: "33:24",
    thumbnail: "https://img.youtube.com/vi/yzeVMecydCE/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=yzeVMecydCE",
  },
  {
    title: "Git & GitHub Tutorial for Beginners",
    channel: "Programming with Mosh",
    duration: "1:09:13",
    thumbnail: "https://img.youtube.com/vi/8JJ101D3knE/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=8JJ101D3knE",
  },
  {
    title: "Complete Guide to Open Source",
    channel: "Eddie Jaoude",
    duration: "15:47",
    thumbnail: "https://img.youtube.com/vi/yzeVMecydCE/hqdefault.jpg",
    url: "https://www.youtube.com/watch?v=yzeVMecydCE",
  },
];

const externalResources = [
  {
    title: "First Contributions",
    description: "Hands-on tutorial to make your first contribution",
    url: "https://firstcontributions.github.io/",
  },
  {
    title: "Open Source Guides",
    description: "Official GitHub guides for open source",
    url: "https://opensource.guide/",
  },
  {
    title: "Good First Issue",
    description: "Curated list of beginner-friendly issues",
    url: "https://goodfirstissue.dev/",
  },
  {
    title: "Up For Grabs",
    description: "Projects with tasks for new contributors",
    url: "https://up-for-grabs.net/",
  },
];

const checklist = [
  { id: 1, label: "Set up Git on your computer", completed: false },
  { id: 2, label: "Create a GitHub account", completed: false },
  { id: 3, label: "Learn basic Git commands", completed: false },
  { id: 4, label: "Find a beginner-friendly project", completed: false },
  { id: 5, label: "Read the project's CONTRIBUTING.md", completed: false },
  { id: 6, label: "Fork the repository", completed: false },
  { id: 7, label: "Create a feature branch", completed: false },
  { id: 8, label: "Make your changes", completed: false },
  { id: 9, label: "Push and create a pull request", completed: false },
  { id: 10, label: "Respond to code review feedback", completed: false },
];

export default function LearnPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="flex items-center gap-3 text-[var(--accent)] mb-4">
              <BookOpen className="w-6 h-6" />
              <span className="text-sm font-medium uppercase tracking-wider">
                Learning Center
              </span>
            </div>
            <h1 className="text-3xl font-bold text-[var(--foreground)] mb-4">
              Learn to Contribute
            </h1>
            <p className="text-lg text-[var(--foreground-muted)] max-w-2xl">
              Everything you need to know to start contributing to open source projects.
              From Git basics to advanced collaboration techniques.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Guides */}
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-semibold text-[var(--foreground)]">
                Step-by-Step Guides
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {guides.map((guide) => (
                  <Link
                    key={guide.id}
                    href={`/learn/${guide.id}`}
                    className="group bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-5 hover:border-[var(--accent)] transition-all duration-200"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-[var(--accent)]/10 rounded-lg text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                        {guide.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                          {guide.title}
                        </h3>
                        <p className="text-sm text-[var(--foreground-muted)] mt-1 line-clamp-2">
                          {guide.description}
                        </p>
                        <div className="flex items-center gap-3 mt-3 text-xs text-[var(--foreground-muted)]">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {guide.duration}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full ${
                              guide.difficulty === "Beginner"
                                ? "bg-[var(--success)]/20 text-[var(--success)]"
                                : "bg-[var(--warning)]/20 text-[var(--warning)]"
                            }`}
                          >
                            {guide.difficulty}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Video Resources */}
              <div className="mt-12">
                <h2 className="text-xl font-semibold text-[var(--foreground)] mb-6 flex items-center gap-2">
                  <Video className="w-5 h-5" />
                  Video Tutorials
                </h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {videos.map((video, index) => (
                    <a
                      key={index}
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg overflow-hidden hover:border-[var(--accent)] transition-colors"
                    >
                      <div className="aspect-video bg-[var(--background-tertiary)] flex items-center justify-center">
                        <Video className="w-12 h-12 text-[var(--foreground-muted)]" />
                      </div>
                      <div className="p-3">
                        <h3 className="text-sm font-medium text-[var(--foreground)] line-clamp-2 group-hover:text-[var(--accent)]">
                          {video.title}
                        </h3>
                        <p className="text-xs text-[var(--foreground-muted)] mt-1">
                          {video.channel} • {video.duration}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Contribution Checklist */}
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-5">
                <h3 className="font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[var(--success)]" />
                  First Contribution Checklist
                </h3>
                <div className="space-y-2">
                  {checklist.map((item) => (
                    <label
                      key={item.id}
                      className="flex items-center gap-3 p-2 rounded hover:bg-[var(--sidebar-hover)] cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        defaultChecked={item.completed}
                        className="w-4 h-4 rounded border-[var(--border)] text-[var(--accent)] focus:ring-[var(--accent)]"
                      />
                      <span className="text-sm text-[var(--foreground-muted)]">
                        {item.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* External Resources */}
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-5">
                <h3 className="font-semibold text-[var(--foreground)] mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-[var(--warning)]" />
                  Recommended Resources
                </h3>
                <div className="space-y-3">
                  {externalResources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 p-2 rounded hover:bg-[var(--sidebar-hover)] transition-colors group"
                    >
                      <ExternalLink className="w-4 h-4 text-[var(--foreground-muted)] mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)]">
                          {resource.title}
                        </p>
                        <p className="text-xs text-[var(--foreground-muted)]">
                          {resource.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-[var(--accent)]/20 to-[var(--success)]/20 border border-[var(--accent)]/30 rounded-lg p-5">
                <h3 className="font-semibold text-[var(--foreground)] mb-2">
                  Ready to Start?
                </h3>
                <p className="text-sm text-[var(--foreground-muted)] mb-4">
                  Find beginner-friendly projects waiting for your contribution.
                </p>
                <Link
                  href="/explore"
                  className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors"
                >
                  Explore Projects
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
