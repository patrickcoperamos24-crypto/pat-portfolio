import { cacheLife } from "next/cache";
import Section from "@/components/ui/Section";

const LOGIN = "patrickcoperamos24-crypto";

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
    repositories(first: 6, privacy: PUBLIC, isFork: false, ownerAffiliations: OWNER, orderBy: { field: PUSHED_AT, direction: DESC }) {
      nodes { name description url stargazerCount primaryLanguage { name } }
    }
  }
}`;

type Day = { date: string; contributionCount: number };
type Repo = {
  name: string;
  description: string | null;
  url: string;
  stargazerCount: number;
  primaryLanguage: { name: string } | null;
};
type GhData = { total: number; weeks: Day[][]; repos: Repo[]; current: number; longest: number };
type GqlResponse = {
  data?: {
    user?: {
      contributionsCollection: {
        contributionCalendar: { totalContributions: number; weeks: { contributionDays: Day[] }[] };
      };
      repositories: { nodes: Repo[] };
    } | null;
  };
};

async function getGithub(): Promise<GhData | null> {
  "use cache";
  cacheLife("hours");

  const token = process.env.GITHUB_TOKEN;
  if (!token) return null;

  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: QUERY, variables: { login: LOGIN } }),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as GqlResponse;
    const user = json.data?.user;
    if (!user) return null;

    const cal = user.contributionsCollection.contributionCalendar;
    const weeks = cal.weeks.map((w) => w.contributionDays);
    const days = weeks.flat();

    let longest = 0;
    let run = 0;
    for (const d of days) {
      if (d.contributionCount > 0) {
        run++;
        longest = Math.max(longest, run);
      } else run = 0;
    }
    let current = 0;
    let i = days.length - 1;
    if (days[i]?.contributionCount === 0) i--; // today may not have a commit yet
    for (; i >= 0 && days[i].contributionCount > 0; i--) current++;

    return { total: cal.totalContributions, weeks, repos: user.repositories.nodes, current, longest };
  } catch {
    return null;
  }
}

function level(n: number) {
  if (n === 0) return 0;
  if (n <= 2) return 1;
  if (n <= 5) return 2;
  if (n <= 9) return 3;
  return 4;
}

const css = `
.gh-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.8rem; margin-bottom: 1.2rem; }
.gh-stat { text-align: center; padding: 1.1rem 0.5rem; }
.gh-stat strong { display: block; font-size: clamp(1.6rem, 5vw, 2.4rem); line-height: 1.1; }
.gh-stat span { font-size: 0.85rem; color: var(--muted); }
.gh-cal { overflow-x: auto; padding-bottom: 0.6rem; }
.gh-inner { display: flex; gap: 3px; width: max-content; }
.gh-week { display: grid; grid-template-rows: repeat(7, 12px); gap: 3px; }
.gh-cell { width: 12px; height: 12px; border-radius: 3px; background: var(--line); }
.gh-cell.empty { background: transparent; }
.gh-cell.l1 { background: color-mix(in srgb, var(--ember) 30%, var(--card)); }
.gh-cell.l2 { background: color-mix(in srgb, var(--ember) 50%, var(--card)); }
.gh-cell.l3 { background: color-mix(in srgb, var(--ember) 75%, var(--card)); }
.gh-cell.l4 { background: var(--ember); }
.gh-repos { display: grid; gap: 0.8rem; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); margin-top: 1.2rem; }
.gh-repo { display: block; transition: transform 0.2s, border-color 0.2s; }
.gh-repo:hover { transform: translateY(-4px); border-color: var(--ember); }
.gh-repo h3 { margin: 0 0 0.3rem; font-size: 1.05rem; }
.gh-repo p { margin: 0 0 0.7rem; color: var(--muted); font-size: 0.9rem; }
.gh-meta { font-size: 0.82rem; color: var(--muted); }
`;

export default async function GithubActivity() {
  const gh = await getGithub();

  return (
    <Section id="github" title="Building, one commit at a time." intro="Live from my GitHub profile, refreshed every hour.">
      <style>{css}</style>
      {gh ? (
        <>
          <div className="gh-stats">
            <div className="card gh-stat"><strong>{gh.total}</strong><span>contributions, last year</span></div>
            <div className="card gh-stat"><strong>{gh.current}d</strong><span>current streak</span></div>
            <div className="card gh-stat"><strong>{gh.longest}d</strong><span>longest streak</span></div>
          </div>

          <div className="card">
            <div className="gh-cal" role="img" aria-label={`${gh.total} contributions in the last year`}>
              <div className="gh-inner">
                {gh.weeks.map((week, wi) => (
                  <div className="gh-week" key={wi}>
                    {wi === 0 &&
                      week.length < 7 &&
                      Array.from({ length: 7 - week.length }).map((_, p) => <span key={`pad${p}`} className="gh-cell empty" />)}
                    {week.map((d) => (
                      <span
                        key={d.date}
                        className={`gh-cell l${level(d.contributionCount)}`}
                        title={`${d.contributionCount} contributions on ${d.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="gh-repos">
            {gh.repos.map((r) => (
              <a className="card gh-repo" key={r.name} href={r.url} target="_blank" rel="noopener noreferrer">
                <h3>{r.name}</h3>
                <p>{r.description ?? "No description yet."}</p>
                <span className="gh-meta">
                  {r.primaryLanguage?.name ?? "Mixed"} · ★ {r.stargazerCount}
                </span>
              </a>
            ))}
          </div>
        </>
      ) : (
        <div className="card">
          <p className="muted" style={{ marginTop: 0 }}>GitHub stats aren&apos;t available right now.</p>
          <a className="btn ghost" href={`https://github.com/${LOGIN}`} target="_blank" rel="noopener noreferrer">
            Open my GitHub
          </a>
        </div>
      )}
    </Section>
  );
}