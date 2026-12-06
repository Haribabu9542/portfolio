import type { GithubProfile, GithubRepo, LanguageStat } from '@/types';
import {
  githubProfileFallback,
  languageStatsFallback,
  featuredReposFallback,
} from '@/data/github';

const API = 'https://api.github.com/users/Haribabu9542';
const USER_AGENT = { 'User-Agent': 'haribabu-portfolio' };

async function fetchJson<T>(url: string, timeoutMs = 6000): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers: USER_AGENT, signal: controller.signal });
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

export interface GithubData {
  profile: GithubProfile;
  repos: GithubRepo[];
  languages: LanguageStat[];
  isLive: boolean;
}

/**
 * Fetches live GitHub data and always falls back to verified static data
 * so the section never renders placeholders or fabricated numbers.
 */
export async function fetchGithubData(): Promise<GithubData> {
  try {
    const [user, repos] = await Promise.all([
      fetchJson<Record<string, unknown>>(`${API}`),
      fetchJson<Array<Record<string, unknown>>>(`${API}/repos?per_page=100&sort=updated`),
    ]);

    const profile: GithubProfile = {
      login: String(user.login ?? githubProfileFallback.login),
      name: String(user.name ?? githubProfileFallback.name),
      avatarUrl: String(user.avatar_url ?? githubProfileFallback.avatarUrl),
      publicRepos: Number(user.public_repos ?? githubProfileFallback.publicRepos),
      followers: Number(user.followers ?? githubProfileFallback.followers),
      following: Number(user.following ?? githubProfileFallback.following),
      createdAt: String(user.created_at ?? githubProfileFallback.createdAt),
      profileUrl: String(user.html_url ?? githubProfileFallback.profileUrl),
    };

    const mappedRepos: GithubRepo[] = repos
      .filter((r) => r.name !== 'Haribabu9542')
      .map((r) => ({
        id: Number(r.id),
        name: String(r.name),
        description: (r.description as string) ?? null,
        language: (r.language as string) ?? null,
        stars: Number(r.stargazers_count ?? 0),
        forks: Number(r.forks_count ?? 0),
        url: String(r.html_url),
        topics: Array.isArray(r.topics) ? (r.topics as string[]) : [],
        pushedAt: String(r.pushed_at ?? ''),
        size: Number(r.size ?? 0),
      }));

    // Build language distribution from the repositories' language endpoints.
    const langBytes: Record<string, number> = {};
    await Promise.all(
      mappedRepos.slice(0, 12).map(async (repo) => {
        try {
          const langs = await fetchJson<Record<string, number>>(
            `${API}/repos/${repo.name}/languages`
          );
          Object.entries(langs).forEach(([l, b]) => {
            langBytes[l] = (langBytes[l] ?? 0) + b;
          });
        } catch {
          /* ignore per-repo language errors */
        }
      })
    );

    const total = Object.values(langBytes).reduce((a, b) => a + b, 0);
    const knownColors: Record<string, string> = {
      Java: '#f89820',
      Dockerfile: '#384d54',
      HTML: '#e34c26',
      JavaScript: '#f1e05a',
      TypeScript: '#3178c6',
      CSS: '#563d7c',
      Shell: '#89e051',
      Python: '#3572A5',
    };
    const languages: LanguageStat[] =
      total > 0
        ? Object.entries(langBytes)
            .map(([name, bytes]) => ({
              name,
              bytes,
              percent: Math.round((bytes / total) * 1000) / 10,
              color: knownColors[name] ?? '#7C5CFC',
            }))
            .sort((a, b) => b.percent - a.percent)
        : languageStatsFallback;

    return { profile, repos: mappedRepos, languages, isLive: true };
  } catch {
    // Network blocked or rate-limited — use verified static data.
    return {
      profile: githubProfileFallback,
      repos: featuredReposFallback,
      languages: languageStatsFallback,
      isLive: false,
    };
  }
}
