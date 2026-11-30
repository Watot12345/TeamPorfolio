import { useEffect, useMemo, useRef, useState } from 'react';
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

interface FetchState {
  username: string;
  data: ContributionDay[] | null;
  total: number;
  error: boolean;
}

function useGithubContributions(username: string) {
  const [state, setState] = useState<FetchState>({
    username: '',
    data: null,
    total: 0,
    error: false,
  });

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();

    fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`, {
      signal: controller.signal,
    })
      .then((r) => {
        if (!r.ok) throw new Error('API error');
        return r.json() as Promise<GithubContribData>;
      })
      .then((d) => {
        const yearTotal = Object.values(d.total).reduce((a, b) => a + b, 0);
        const all = d.contributions;
        const last364 = all.slice(Math.max(0, all.length - 364));
        setState({ username, data: last364, total: yearTotal, error: false });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({ username, data: null, total: 0, error: true });
      });

    return () => controller.abort();
  }, [username]);

  const loading = Boolean(username) && state.username !== username;
  return {
    data: loading ? null : state.data,
    total: loading ? 0 : state.total,
    loading,
    error: loading ? false : state.error,
  };
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const LEVEL_FILLS = ['#0d1933', '#1e3252', '#3e5778', '#7d96b5', '#e2e8f0'] as const;
const SKELETON_CELLS = Array.from({ length: 364 }, (_, i) => i);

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

interface MemberHeatmapProps {
  name: string;
  username: string;
  inView: boolean;
  delayIndex: number;
}

function MemberHeatmap({ name, username, inView, delayIndex }: MemberHeatmapProps) {
  const { data, total, loading, error } = useGithubContributions(username);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const monthLabels = useMemo(() => {
    if (!data || data.length === 0) return [];
    const labels: { week: number; label: string }[] = [];
    let lastMonth = -1;
    const totalWeeks = Math.floor(data.length / 7);
    for (let w = 0; w < totalWeeks; w++) {
      const day = data[w * 7];
      if (!day) continue;
      const month = Number(day.date.slice(5, 7)) - 1;
      if (month !== lastMonth) {
        // Avoid overlapping labels on very first column if next month is 1 week away
        if (labels.length === 0 || w - labels[labels.length - 1].week >= 3) {
          labels.push({ week: w, label: MONTH_NAMES[month] ?? '' });
        }
        lastMonth = month;
      }
    }
    return labels;
  }, [data]);

  const showTooltipAt = (x: number, y: number, text: string) => {
    const tip = tooltipRef.current;
    if (!tip) return;
    tip.textContent = text;
    tip.style.display = 'block';
    tip.style.left = `${Math.min(x + 14, window.innerWidth - 220)}px`;
    tip.style.top = `${Math.max(y - 34, 8)}px`;
  };

  const hideTooltip = () => {
    if (tooltipRef.current) tooltipRef.current.style.display = 'none';
  };

  return (
    <div className="heatmap-member">
      <div className="heatmap-member-header">
        <div className="heatmap-user-meta">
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
        </div>
        {!loading && !error && (
          <span className="heatmap-total">{total.toLocaleString()} contributions (last year)</span>
        )}
      </div>

      {/* Month labels (desktop) */}
      {monthLabels.length > 0 && (
        <div className="heatmap-months" aria-hidden="true">
          {monthLabels.map((m) => (
            <span
              key={`${m.week}-${m.label}`}
              className="heatmap-month-label"
              style={{ gridColumnStart: m.week + 1 }}
            >
              {m.label}
            </span>
          ))}
        </div>
      )}

      {/* Grid */}
      {loading ? (
        <div className="heatmap-cells heatmap-cells--skeleton" aria-busy="true" aria-label={`Loading GitHub activity for @${username}`}>
          {SKELETON_CELLS.map((i) => (
            <div key={i} className="heatmap-cell heatmap-cell--skeleton" />
          ))}
        </div>
      ) : error ? (
        <div className="heatmap-error">
          <span>
            Could not load live graph for{' '}
            <a href={`https://github.com/${username}`} target="_blank" rel="noopener noreferrer">
              @{username}
            </a>
            .
          </span>
        </div>
      ) : (
        <div
          className="heatmap-cells"
          style={{
            opacity: inView ? 1 : 0,
            transition: `opacity 0.6s ease ${delayIndex * 0.14}s`,
          }}
          role="region"
          aria-label={`GitHub contribution graph for @${username}: ${total.toLocaleString()} contributions in the last year`}
        >
          {data?.map((day) => {
            const label =
              day.count === 0
                ? `No contributions on ${day.date}`
                : `${day.count} contribution${day.count > 1 ? 's' : ''} on ${day.date}`;
            return (
              <div
                key={day.date}
                className="heatmap-cell"
                style={{ background: LEVEL_FILLS[day.level] }}
                tabIndex={0}
                title={label}
                aria-label={label}
                onMouseMove={(e) => showTooltipAt(e.clientX, e.clientY, label)}
                onMouseLeave={hideTooltip}
                onFocus={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  showTooltipAt(rect.left, rect.top, label);
                }}
                onBlur={hideTooltip}
              />
            );
          })}
        </div>
      )}

      <p className="heatmap-mobile-note">Showing recent weeks · tap any square or open GitHub for full year</p>

      {/* Tooltip (fixed to viewport) */}
      <div ref={tooltipRef} className="heatmap-tooltip" style={{ display: 'none' }} aria-hidden="true" />
    </div>
  );
}

export function GitContributions() {
  const { ref, inView } = useInView(0.08);
  const membersWithGithub = team.filter((m) => m.githubUsername);

  return (
    <section className="section section--alt" id="contributions" ref={ref as React.Ref<HTMLElement>}>
      <div className="container">
        <SectionHeading
          eyebrow="// Git Activity"
          heading="Code speaks for itself."
          body="Live contribution graphs pulled directly from GitHub."
        />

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
