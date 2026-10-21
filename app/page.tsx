import { ReservationPanel } from '../components/ReservationPanel';
import { ContentCalendar } from '../components/ContentCalendar';
import { TeamPanel } from '../components/TeamPanel';
import { ReviewDashboard } from '../components/ReviewDashboard';
import profile from '../data/restaurant-profile.json';
import info from '../data/papai-info.json';

const GALLERY_SLOTS = ['Rooftop at sunset', 'Signature dish', 'Bar', 'Live DJ night', 'Kuminda Krioyo', 'Sports night'];

const instagramHandle = profile.instagram;
const instagramUrl = `https://www.instagram.com/${instagramHandle.replace(/^@/, '')}/`;

export default function HomePage() {
  return (
    <div className="page-inner">
      <header className="page-hero card legacy-hero rooftop-hero">
        <div className="pill">Since 1933 • Willemstad, Curaçao</div>
        <h1 className="accent legacy-title">{info.name}</h1>
        <p className="legacy-lead">{info.type} — Willemstad, Curaçao</p>
        <p className="muted legacy-copy">Open Wednesday to Sunday • Closed Monday &amp; Tuesday</p>
        <ul className="feature-chips" aria-label="Highlights">
          {info.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <div className="cta-row">
          <a className="button button--primary" href={info.whatsapp} target="_blank" rel="noopener noreferrer">
            Reserve via WhatsApp
          </a>
          <a className="button button--secondary" href="#this-week">This week at Papai</a>
        </div>
      </header>

      <section className="card" id="this-week" aria-labelledby="this-week-title">
        <div className="section-title" id="this-week-title">This Week at Papai</div>
        <div className="event-grid">
          {info.weekly_events.map((event) => (
            <article key={event.day} className="event-card">
              <div className="event-day">{event.day}</div>
              <h3>{event.name}</h3>
              <p className="event-meta">{event.hours} • {event.music}</p>
              <p className="muted">{event.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card" aria-labelledby="gallery-title">
        <div className="section-title" id="gallery-title">Gallery</div>
        <div className="gallery-grid">
          {GALLERY_SLOTS.map((label) => (
            <div key={label} className="gallery-slot" role="img" aria-label={`${label} photo placeholder`}>
              <span>{label}</span>
              <small className="muted">Photo coming soon</small>
            </div>
          ))}
        </div>
      </section>

      <footer className="card site-footer" id="contact" aria-labelledby="contact-title">
        <div className="section-title" id="contact-title">Visit Papai</div>
        <ul className="stat-list">
          <li><span>Address</span><strong>{info.address}</strong></li>
          {info.hours_by_day.map((slot) => (
            <li key={slot.days}><span>{slot.days}</span><strong>{slot.hours}</strong></li>
          ))}
          <li>
            <span>Phone / WhatsApp</span>
            <strong><a href={info.whatsapp} target="_blank" rel="noopener noreferrer">{info.phone}</a></strong>
          </li>
          <li>
            <span>Instagram</span>
            <strong><a href={instagramUrl} target="_blank" rel="noopener noreferrer">{instagramHandle}</a></strong>
          </li>
        </ul>
      </footer>

      <h2 className="section-heading">Operations preview</h2>

      <section className="grid">
        <div className="card">
          <ReservationPanel />
        </div>
        <div className="card">
          <ContentCalendar />
        </div>
        <div className="card">
          <TeamPanel />
        </div>
        <div className="card">
          <ReviewDashboard />
        </div>
      </section>
    </div>
  );
}
