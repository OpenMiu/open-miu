"use client";

import { useSearchParams } from "next/navigation";
import { Header, Footer } from "@/components";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, RefreshCw } from "lucide-react";
import { Suspense } from "react";

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  const errorMessages: Record<string, string> = {
    Configuration: "There is a problem with the server configuration.",
    AccessDenied: "Access was denied. You may not have permission.",
    Verification: "The verification link has expired or has already been used.",
    Default: "An unexpected error occurred during authentication.",
  };

  const errorMessage = error ? errorMessages[error] || errorMessages.Default : errorMessages.Default;

  return (
    <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-8 text-center">
      <div className="w-16 h-16 rounded-full bg-[var(--error)]/20 flex items-center justify-center mx-auto mb-4">
        <AlertTriangle className="w-8 h-8 text-[var(--error)]" />
      </div>
      <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">
        Authentication Error
      </h1>
      <p className="text-[var(--foreground-muted)] mb-6">{errorMessage}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/"
          className="flex items-center gap-2 px-4 py-2 bg-[var(--button-secondary)] hover:bg-[var(--button-secondary-hover)] text-[var(--foreground)] rounded-lg transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Go Home
        </Link>
        <Link
          href="/auth/signin"
          className="flex items-center gap-2 px-4 py-2 bg-[var(--button-primary)] hover:bg-[var(--button-primary-hover)] text-white rounded-lg transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Try Again
        </Link>
      </div>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Suspense
            fallback={
              <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg p-8 text-center">
                <p className="text-[var(--foreground-muted)]">Loading...</p>
              </div>
            }
          >
            <ErrorContent />
          </Suspense>
        </div>
      </main>

      <Footer />
    </div>
  );
}
