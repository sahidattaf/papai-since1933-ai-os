import { ContentPlanner } from '../../components/ContentPlanner';
import info from '../../data/papai-info.json';

// Pre-fill the planner with Papai's weekly events, one card per event day.
const weeklyEvents: Record<string, string> = Object.fromEntries(
  info.weekly_events.map((event) => [event.day, `${event.name} — ${event.description}`])
);

export default function ContentPage() {
  return (
    <div>
      <section className="card">
        <h1 className="accent">Content Planner</h1>
        <p className="muted">Plan posts for each weekly event at Papai (Wednesday to Sunday).</p>
      </section>

      <section>
        <ContentPlanner initial={weeklyEvents} />
      </section>
    </div>
  );
}
