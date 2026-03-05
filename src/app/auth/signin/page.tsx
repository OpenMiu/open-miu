"use client";

import { signIn } from "next-auth/react";
import { Header, Footer } from "@/components";
import { Github, ArrowRight, Shield, Zap, Users } from "lucide-react";

const benefits = [
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Personalized Recommendations",
    description: "Get project suggestions based on your skills and interests",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Track Your Progress",
    description: "Monitor your contributions and learning journey",
  },
  {
    icon: <Shield className="w-5 h-5" />,
    title: "Secure & Private",
    description: "We only access public profile information",
  },
];

export default function SignInPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Sign In Card */}
          <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-xl bg-[var(--accent)] flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-2xl">OM</span>
              </div>
              <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">
                Welcome to OpenMiu
              </h1>
              <p className="text-[var(--foreground-muted)]">
                Sign in to start your open source journey
              </p>
            </div>

            <button
              onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
              className="flex items-center justify-center gap-3 w-full px-4 py-3 bg-[var(--foreground)] hover:bg-[var(--foreground)]/90 text-[var(--background)] font-medium rounded-lg transition-colors mb-6"
            >
              <Github className="w-5 h-5" />
              Continue with GitHub
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="p-2 bg-[var(--accent)]/10 rounded text-[var(--accent)]">
                    {benefit.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[var(--foreground)]">
                      {benefit.title}
                    </p>
                    <p className="text-xs text-[var(--foreground-muted)]">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs text-center text-[var(--foreground-muted)]">
              By signing in, you agree to our{" "}
              <a href="#" className="text-[var(--accent)] hover:underline">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="text-[var(--accent)] hover:underline">
                Privacy Policy
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
