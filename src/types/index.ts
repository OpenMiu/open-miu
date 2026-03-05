// Type definitions for OpenMiu

export interface GitHubUser {
  id: number;
  login: string;
  name: string | null;
  email: string | null;
  avatar_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
}

export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  clone_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  open_issues_count: number;
  topics: string[];
  default_branch: string;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  license: {
    name: string;
    spdx_id: string;
  } | null;
}

export interface Issue {
  id: number;
  number: number;
  title: string;
  body: string | null;
  state: 'open' | 'closed';
  html_url: string;
  labels: Label[];
  user: {
    login: string;
    avatar_url: string;
  };
  created_at: string;
  updated_at: string;
  comments: number;
}

export interface Label {
  id: number;
  name: string;
  color: string;
  description: string | null;
}

export interface BeginnerFriendlyRepo extends Repository {
  beginner_score: number;
  good_first_issues_count: number;
  has_contributing_guide: boolean;
  has_readme: boolean;
  readme_quality: 'excellent' | 'good' | 'needs_improvement';
}

export interface SearchFilters {
  language?: string;
  topics?: string[];
  minStars?: number;
  maxStars?: number;
  hasGoodFirstIssues?: boolean;
  sortBy?: 'stars' | 'forks' | 'updated' | 'beginner_score';
}

export interface SavedRepository {
  id: string;
  repositoryId: number;
  fullName: string;
  addedAt: string;
  notes?: string;
  progress?: 'not_started' | 'exploring' | 'contributed' | 'completed';
}

export interface ContributionGuide {
  repositoryFullName: string;
  hasContributing: boolean;
  hasCodeOfConduct: boolean;
  hasIssueTemplate: boolean;
  hasPullRequestTemplate: boolean;
  contributingContent?: string;
}
