import { ContentCalendar } from '../components/ContentCalendar';
import { ReservationPanel } from '../components/ReservationPanel';
import { TeamPanel } from '../components/TeamPanel';
import { ReviewDashboard } from '../components/ReviewDashboard';
import data from '../data/restaurant-profile.json';
import info from '../data/papai-info.json';
import calendar from '../data/content-calendar.json';
import { buildWhatsAppLink } from '../lib/whatsapp';

const GALLERY_SLOTS = ['Dining room', 'Signature dish', 'Kitchen', 'Family history', 'Team', 'Events'];

const yearsOfService = new Date().getFullYear() - info.founded;

export default function HomePage() {
  const whatsappLink = buildWhatsAppLink(info.phone, info.whatsapp_message);

  return (
    <div className="page-inner">
      <header className="page-hero card legacy-hero">
        <div className="pill">Since {info.founded} • Curaçao</div>
        <h1 className="accent legacy-title">{info.name}</h1>
        <p className="legacy-lead">
          {yearsOfService} years of family, heritage and local cooking in Curaçao.
        </p>
        <p className="muted legacy-copy">
          A table at Papai is part of a story that started in {info.founded}. Reserve yours in a few seconds on WhatsApp.
        </p>
        <div className="cta-row">
          <a className="button button--primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Reserve via WhatsApp
          </a>
          <a className="button button--secondary" href="#contact">Contact &amp; hours</a>
        </div>
      </header>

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

      <section className="card" id="contact" aria-labelledby="contact-title">
        <div className="section-title" id="contact-title">Contact</div>
        <ul className="stat-list">
          <li><span>Address</span><strong>{info.address}</strong></li>
          <li><span>Phone / WhatsApp</span><strong>{info.phone}</strong></li>
          <li><span>Hours</span><strong>{info.hours}</strong></li>
          <li><span>Menu highlights</span><strong>{info.menu_highlights}</strong></li>
        </ul>
        {info.status === 'placeholder' && (
          <p className="muted placeholder-note">Details shown are placeholders pending confirmation by Papai.</p>
        )}
      </section>

      <h2 className="section-heading">Operations preview</h2>

      <section className="grid">
        <div className="card">
          <div className="section-title">Profile</div>
          <h2 style={{ marginTop: 0 }}>{data.restaurant_name}</h2>
          <p className="muted" style={{ margin: 0 }}>{data.instagram}</p>
        </div>

        <div className="card">
          <div className="section-title">Social snapshot</div>
          <ul className="stat-list">
            <li><span>Posts</span><strong>{data.status.posts}</strong></li>
            <li><span>Followers</span><strong>{data.status.followers}</strong></li>
            <li><span>Signals</span><strong>{data.signals.join(', ')}</strong></li>
          </ul>
        </div>

        <div className="card">
          <div className="section-title">Content rhythm</div>
          <ul className="stat-list">
            {Object.entries(calendar).map(([day, theme]) => (
              <li key={day}><span>{day}</span><strong>{theme}</strong></li>
            ))}
          </ul>
        </div>
      </section>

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
