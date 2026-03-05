"use client";

import { Header, Footer } from "@/components";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";
import {
  Github,
  Compass,
  BookOpen,
  GitPullRequest,
  Star,
  Users,
  Zap,
  CheckCircle,
  ArrowRight,
  Code2,
  Heart,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: <Compass className="w-6 h-6" />,
    title: "Discover Projects",
    description:
      "Find beginner-friendly repositories with 'good first issue' labels across various languages and frameworks.",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Learn Best Practices",
    description:
      "Access curated guides on Git workflows, code reviews, and open source etiquette.",
  },
  {
    icon: <GitPullRequest className="w-6 h-6" />,
    title: "Track Progress",
    description:
      "Monitor your contributions, saved repositories, and learning journey in one place.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Join Community",
    description:
      "Connect with other beginners and mentors who are passionate about open source.",
  },
];

const stats = [
  { value: "10K+", label: "Repositories" },
  { value: "50K+", label: "Good First Issues" },
  { value: "100+", label: "Languages" },
  { value: "5K+", label: "Contributors" },
];

const steps = [
  {
    number: "01",
    title: "Sign in with GitHub",
    description: "Connect your GitHub account to get personalized recommendations.",
  },
  {
    number: "02",
    title: "Explore Repositories",
    description: "Browse beginner-friendly projects filtered by language and topics.",
  },
  {
    number: "03",
    title: "Find an Issue",
    description: "Pick a 'good first issue' that matches your skill level.",
  },
  {
    number: "04",
    title: "Make Your Contribution",
    description: "Fork, code, and submit your first pull request!",
  },
];

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent)]/10 via-transparent to-transparent" />
          
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(var(--foreground) 1px, transparent 1px),
                linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
              `,
              backgroundSize: "50px 50px",
            }}
          />

          <div className="relative max-w-6xl mx-auto px-4 py-24 sm:py-32">
            <div className="text-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent)]/10 border border-[var(--accent)]/20 rounded-full mb-8 animate-fade-in">
                <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                <span className="text-sm text-[var(--accent)]">
                  Your Open Source Journey Starts Here
                </span>
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 animate-fade-in">
                Contribute to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--success)]">
                  Open Source
                </span>
                <br />
                Without the Overwhelm
              </h1>

              {/* Subtitle */}
              <p className="text-lg sm:text-xl text-[var(--foreground-muted)] max-w-2xl mx-auto mb-10 animate-fade-in">
                OpenMiu helps beginners find the perfect first project, learn contribution
                best practices, and make their mark on open source.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
                {session ? (
                  <Link
                    href="/explore"
                    className="flex items-center gap-2 px-6 py-3 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors"
                  >
                    <Compass className="w-5 h-5" />
                    Explore Repositories
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    onClick={() => signIn("github")}
                    className="flex items-center gap-2 px-6 py-3 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    Get Started with GitHub
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
                <Link
                  href="/learn"
                  className="flex items-center gap-2 px-6 py-3 bg-[var(--button-secondary)] hover:bg-[var(--button-secondary-hover)] text-[var(--foreground)] font-medium rounded-lg transition-colors"
                >
                  <BookOpen className="w-5 h-5" />
                  Learning Resources
                </Link>
              </div>
            </div>

            {/* Terminal Preview */}
            <div className="mt-16 max-w-4xl mx-auto animate-fade-in">
              <div className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-lg overflow-hidden shadow-2xl shadow-[var(--accent)]/5">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-[var(--background-tertiary)] border-b border-[var(--border)]">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <span className="flex-1 text-center text-sm text-[var(--foreground-muted)]">
                    OpenMiu Terminal
                  </span>
                </div>
                {/* Terminal Content */}
                <div className="p-6 font-mono text-sm">
                  <div className="flex items-center gap-2 text-[var(--success)]">
                    <span>$</span>
                    <span className="text-[var(--foreground)]">openmiu search --beginner --language javascript</span>
                  </div>
                  <div className="mt-4 space-y-2 text-[var(--foreground-muted)]">
                    <p>
                      <span className="text-[var(--info)]">✓</span> Found 1,247 beginner-friendly repositories
                    </p>
                    <p>
                      <span className="text-[var(--info)]">✓</span> 3,891 good first issues available
                    </p>
                    <p>
                      <span className="text-[var(--info)]">✓</span> Filtering by: JavaScript, TypeScript, React
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-[var(--success)]">
                    <span>$</span>
                    <span className="text-[var(--foreground)] animate-pulse">_</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-y border-[var(--border)] bg-[var(--background-secondary)]">
          <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl sm:text-4xl font-bold text-[var(--accent)]">
                    {stat.value}
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)] mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
                Everything You Need to Start
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
                From finding the right project to making your first contribution, we&apos;ve got you covered.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6 hover:border-[var(--accent)] transition-all duration-200 hover:shadow-lg hover:shadow-[var(--accent)]/5"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[var(--accent)]/10 rounded-lg text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-white transition-colors">
                      {feature.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-[var(--foreground-muted)]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 bg-[var(--background-secondary)]">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
                How It Works
              </h2>
              <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
                Four simple steps to make your first open source contribution.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="relative">
                  <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-6 h-full">
                    <span className="text-4xl font-bold text-[var(--accent)]/20">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-semibold text-[var(--foreground)] mt-4 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[var(--foreground-muted)]">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <ArrowRight className="hidden lg:block absolute top-1/2 -right-5 w-4 h-4 text-[var(--accent)] transform -translate-y-1/2" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Open Source Section */}
        <section className="py-24">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-6">
                  Why Contribute to Open Source?
                </h2>
                <div className="space-y-4">
                  {[
                    "Build a portfolio that showcases real-world contributions",
                    "Learn from experienced developers through code reviews",
                    "Develop collaboration and communication skills",
                    "Give back to projects you use every day",
                    "Stand out to employers in the tech industry",
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-[var(--success)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--foreground-muted)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-8">
                <Code2 className="w-12 h-12 text-[var(--accent)] mb-6" />
                <blockquote className="text-lg text-[var(--foreground)] mb-4">
                  &quot;My first open source contribution was terrifying. OpenMiu made it feel
                  achievable by helping me find the right project and guiding me through
                  the process.&quot;
                </blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[var(--accent)] flex items-center justify-center">
                    <span className="text-white font-medium">JD</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      Jane Developer
                    </p>
                    <p className="text-xs text-[var(--foreground-muted)]">
                      First-time Contributor
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-b from-[var(--background)] to-[var(--accent)]/10">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 mb-6">
              <Heart className="w-6 h-6 text-[var(--error)]" />
              <Star className="w-6 h-6 text-[var(--warning)]" />
              <Zap className="w-6 h-6 text-[var(--accent)]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
              Ready to Make Your First Contribution?
            </h2>
            <p className="text-lg text-[var(--foreground-muted)] mb-8 max-w-2xl mx-auto">
              Join thousands of developers who started their open source journey with OpenMiu.
              Your first pull request is just a few clicks away.
            </p>
            {session ? (
              <Link
                href="/explore"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors text-lg"
              >
                <Compass className="w-5 h-5" />
                Start Exploring
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : (
              <button
                onClick={() => signIn("github")}
                className="inline-flex items-center gap-2 px-8 py-4 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white font-medium rounded-lg transition-colors text-lg"
              >
                <Github className="w-5 h-5" />
                Get Started for Free
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
