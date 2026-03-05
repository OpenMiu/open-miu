"use client";

import { useEffect, useState, useCallback, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Header, Footer, RepositoryCard } from "@/components";
import { Repository } from "@/types";
import {
  Search,
  Filter,
  SortAsc,
  ChevronDown,
  Loader2,
  AlertCircle,
  X,
} from "lucide-react";

const languages = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "Go",
  "Rust",
  "C++",
  "C#",
  "Ruby",
  "PHP",
  "Swift",
  "Kotlin",
];

const sortOptions = [
  { value: "stars", label: "Most Stars" },
  { value: "forks", label: "Most Forks" },
  { value: "updated", label: "Recently Updated" },
  { value: "help-wanted-issues", label: "Help Wanted Issues" },
];

function ExploreContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [selectedLanguage, setSelectedLanguage] = useState(
    searchParams.get("language") || ""
  );
  const [selectedSort, setSelectedSort] = useState(
    searchParams.get("sort") || "stars"
  );
  const [showFilters, setShowFilters] = useState(false);

  const searchRepositories = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Build search query for beginner-friendly repos
      let query = `good-first-issues:>0`;
      if (searchQuery) {
        query += ` ${searchQuery}`;
      }
      if (selectedLanguage) {
        query += ` language:${selectedLanguage}`;
      }

      const response = await fetch(
        `https://api.github.com/search/repositories?q=${encodeURIComponent(
          query
        )}&sort=${selectedSort}&per_page=30`,
        {
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch repositories");
      }

      const data = await response.json();
      setRepositories(data.items || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  }, [searchQuery, selectedLanguage, selectedSort]);

  useEffect(() => {
    const debounce = setTimeout(() => {
      searchRepositories();
    }, 300);

    return () => clearTimeout(debounce);
  }, [searchRepositories]);

  const updateSearchParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/explore?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchParams("q", searchQuery);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)]">
      <Header />

      <main className="flex-1">
        {/* Search Header */}
        <div className="bg-[var(--background-secondary)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold text-[var(--foreground)] mb-2">
              Explore Repositories
            </h1>
            <p className="text-[var(--foreground-muted)] mb-6">
              Discover beginner-friendly open source projects to contribute to
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--foreground-muted)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search repositories by name, description, or topic..."
                  className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg py-3 pl-12 pr-4 text-[var(--foreground)] placeholder:text-[var(--foreground-muted)] focus:border-[var(--input-focus-border)] focus:outline-none"
                />
              </div>
            </form>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-[var(--button-secondary)] hover:bg-[var(--button-secondary-hover)] text-[var(--foreground)] rounded-lg transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filters
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    showFilters ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Language Quick Filters */}
              <div className="flex flex-wrap gap-2">
                {languages.slice(0, 6).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      const newValue = selectedLanguage === lang ? "" : lang;
                      setSelectedLanguage(newValue);
                      updateSearchParams("language", newValue);
                    }}
                    className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                      selectedLanguage === lang
                        ? "bg-[var(--accent)] text-white"
                        : "bg-[var(--button-secondary)] text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {/* Sort Dropdown */}
              <div className="ml-auto flex items-center gap-2">
                <SortAsc className="w-4 h-4 text-[var(--foreground-muted)]" />
                <select
                  value={selectedSort}
                  onChange={(e) => {
                    setSelectedSort(e.target.value);
                    updateSearchParams("sort", e.target.value);
                  }}
                  className="bg-[var(--input-bg)] border border-[var(--input-border)] rounded-lg px-3 py-2 text-sm text-[var(--foreground)] focus:border-[var(--input-focus-border)] focus:outline-none"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Extended Filters Panel */}
            {showFilters && (
              <div className="mt-4 p-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg animate-fade-in">
                <div className="flex flex-wrap gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-[var(--foreground)] mb-2">
                      Language
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {languages.map((lang) => (
                        <button
                          key={lang}
                          onClick={() => {
                            const newValue =
                              selectedLanguage === lang ? "" : lang;
                            setSelectedLanguage(newValue);
                            updateSearchParams("language", newValue);
                          }}
                          className={`px-3 py-1.5 text-sm rounded-full transition-colors ${
                            selectedLanguage === lang
                              ? "bg-[var(--accent)] text-white"
                              : "bg-[var(--button-secondary)] text-[var(--foreground-muted)] hover:text-[var(--foreground)]"
                          }`}
                        >
                          {lang}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Active Filters */}
            {(selectedLanguage || searchQuery) && (
              <div className="flex items-center gap-2 mt-4">
                <span className="text-sm text-[var(--foreground-muted)]">
                  Active filters:
                </span>
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--accent)]/20 text-[var(--accent)] text-sm rounded">
                    Search: {searchQuery}
                    <button
                      onClick={() => {
                        setSearchQuery("");
                        updateSearchParams("q", "");
                      }}
                      className="hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {selectedLanguage && (
                  <span className="inline-flex items-center gap-1 px-2 py-1 bg-[var(--accent)]/20 text-[var(--accent)] text-sm rounded">
                    {selectedLanguage}
                    <button
                      onClick={() => {
                        setSelectedLanguage("");
                        updateSearchParams("language", "");
                      }}
                      className="hover:text-white"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" />
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center py-16">
              <AlertCircle className="w-12 h-12 text-[var(--error)] mb-4" />
              <p className="text-[var(--foreground)]">{error}</p>
              <button
                onClick={searchRepositories}
                className="mt-4 px-4 py-2 bg-[var(--button-primary)] text-white rounded-lg"
              >
                Try Again
              </button>
            </div>
          ) : repositories.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-[var(--foreground-muted)]">
                No repositories found. Try adjusting your search criteria.
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm text-[var(--foreground-muted)] mb-6">
                Found {repositories.length} beginner-friendly repositories
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {repositories.map((repo) => (
                  <RepositoryCard key={repo.id} repository={repo} />
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
          <Loader2 className="w-8 h-8 text-[var(--accent)] animate-spin" />
        </div>
      }
    >
      <ExploreContent />
    </Suspense>
  );
}
