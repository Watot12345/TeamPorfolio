import { useEffect, useRef, useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { useInView } from '../../hooks/useInView';
import { team } from '../../data/team';

/* ── GitHub Contributions API ────────────────────────────── */
// Uses jogruber's free proxy (no auth needed, 1yr of data)
// https://github-contributions-api.jogruber.de/

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface GithubContribData {
  total: Record<string, number>;
  contributions: ContributionDay[];
}

function useGithubContributions(username: string) {
  const [data, setData] = useState<ContributionDay[] | null>(null);
  const [total, setTotal] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError(false);

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`)
      .then((r) => {
        if (!r.ok) throw new Error('API error');
        return r.json() as Promise<GithubContribData>;
      })
      .then((d) => {
        const yearTotal = Object.values(d.total).reduce((a, b) => a + b, 0);
        setTotal(yearTotal);
        // Take last 52 weeks = 364 days
        const all = d.contributions;
        const last364 = all.slice(Math.max(0, all.length - 364));
        setData(last364);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  }, [username]);

  return { data, total, loading, error };
}

/* ── Heatmap cell colors — B&W sketch palette ────────────── */
const LEVEL_FILLS = ['#e8e0d0', '#b8b0a0', '#7c7470', '#3c3430', '#161616'] as const;

/* ── GitHub Logo SVG ─────────────────────────────────────── */
function GitHubLogo({ size = 18 }: { size?: number }) {
  return (
    <svg
      height={size}
      width={size}
      viewBox="0 0 98 96"
      aria-hidden="true"
      style={{ fill: 'currentColor' }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
      />
    </svg>
  );
}

/* ── Single member heatmap ───────────────────────────────── */
interface MemberHeatmapProps {
  name: string;
  username: string;
  inView: boolean;
  delayIndex: number;
}

function MemberHeatmap({ name, username, inView, delayIndex }: MemberHeatmapProps) {
  const { data, total, loading, error } = useGithubContributions(username);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const showTooltip = (e: React.MouseEvent, text: string) => {
    const tip = tooltipRef.current;
    if (!tip) return;
    tip.textContent = text;
    tip.style.display = 'block';
    tip.style.left = `${e.clientX + 14}px`;
    tip.style.top = `${e.clientY - 32}px`;
  };
  const hideTooltip = () => {
    if (tooltipRef.current) tooltipRef.current.style.display = 'none';
  };

  return (
    <div className="heatmap-member">
      {/* Header */}
      <div className="heatmap-member-header">
        <GitHubLogo size={16} />
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="heatmap-username"
        >
          @{username}
        </a>
        <span className="heatmap-name-label">{name}</span>
        {!loading && !error && (
          <span className="heatmap-total">{total.toLocaleString()} contributions</span>
        )}
      </div>

      {/* Grid */}
      <div
        className="heatmap-cells"
        style={{
          opacity: inView && !loading ? 1 : 0,
          transition: `opacity 0.7s ease ${delayIndex * 0.18}s`,
        }}
        aria-label={`GitHub contribution graph for @${username}`}
      >
        {loading && (
          <div className="heatmap-loading">
            <span>Loading @{username}…</span>
          </div>
        )}
        {error && (
          <div className="heatmap-error">
            <span>Could not load @{username}</span>
          </div>
        )}
        {data &&
          data.map((day) => (
            <div
              key={day.date}
              className="heatmap-cell"
              style={{ background: LEVEL_FILLS[day.level] }}
              onMouseMove={(e) =>
                showTooltip(
                  e,
                  day.count === 0
                    ? `No contributions on ${day.date}`
                    : `${day.count} contribution${day.count > 1 ? 's' : ''} on ${day.date}`
                )
              }
              onMouseLeave={hideTooltip}
              aria-label={`${day.count} contributions on ${day.date}`}
            />
          ))}
      </div>

      {/* Tooltip (fixed to viewport) */}
      <div ref={tooltipRef} className="heatmap-tooltip" style={{ display: 'none' }} />
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export function GitContributions() {
  const { ref, inView } = useInView(0.08);
  const membersWithGithub = team.filter((m) => m.githubUsername);

  return (
    <section className="section section--alt" id="contributions" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Git Activity"
          heading="Code speaks for itself."
          body="Real-time contribution graphs pulled directly from GitHub."
        />

        {/* Legend */}
        <div className="heatmap-legend">
          <span className="heatmap-legend-label">Less</span>
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <div
              key={lvl}
              className="heatmap-legend-cell"
              style={{ background: LEVEL_FILLS[lvl] }}
            />
          ))}
          <span className="heatmap-legend-label">More</span>
        </div>

        <div className="heatmap-grid">
          {membersWithGithub.map((member, i) => (
            <MemberHeatmap
              key={member.id}
              name={member.name}
              username={member.githubUsername!}
              inView={inView}
              delayIndex={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
