import { RestaurantCard } from '../../components/RestaurantCard';
import { ReviewDashboard } from '../../components/ReviewDashboard';
import info from '../../data/papai-info.json';

export default function DashboardPage() {
  return (
    <div>
      <section className="card">
        <h1 className="accent">Dashboard</h1>
        <p className="muted">Reservations, content, team intake, reviews, and manager reporting.</p>
      </section>

      <section className="grid">
        <div className="card"><RestaurantCard /></div>
        <div className="card">
          <h2>This week</h2>
          <ul className="stat-list">
            {info.weekly_events.map((event) => (
              <li key={event.day}><span>{event.day}</span><strong>{event.name} • {event.hours}</strong></li>
            ))}
          </ul>
        </div>
        <div className="card"><ReviewDashboard /></div>
        <div className="card"><p className="muted">No live reservation data connected. Empty state: connect Supabase or import CSV to see reservations.</p></div>
      </section>
    </div>
  );
}
