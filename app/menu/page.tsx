import info from '../../data/papai-info.json';

export const metadata = {
  title: 'Menu — Papai since 1933',
};

type MenuItem = { name: string; description: string; price: string };
type MenuSection = { group: string; name: string; note: string; items: MenuItem[] };

const sections = info.menu.sections as MenuSection[];
const groups = Array.from(new Set(sections.map((section) => section.group)));

function sectionId(name: string) {
  return `menu-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
}

export default function MenuPage() {
  return (
    <div className="page-inner">
      <section className="card">
        <h1 className="accent" style={{ marginTop: 0 }}>Menu</h1>
        <p className="muted" style={{ margin: 0 }}>{info.type} • {info.address}</p>
      </section>

      <div className="menu-notice menu-notice--week" role="note">🌟 This Week at Papai</div>

      {groups.map((group) => (
        <section key={group} className="menu-group" aria-labelledby={sectionId(group)}>
          <h2 id={sectionId(group)} className="section-heading">{group}</h2>
          <div className="menu-grid">
            {sections
              .filter((section) => section.group === group)
              .map((section) => (
                <section key={section.name} className="card menu-section" aria-labelledby={sectionId(section.name)}>
                  <h3 id={sectionId(section.name)} className="menu-section-title">{section.name}</h3>
                  {section.note && <p className="muted menu-section-description">{section.note}</p>}
                  <ul className="menu-items">
                    {section.items.map((item) => (
                      <li key={item.name}>
                        <span className="menu-item-text">
                          <span>{item.name}</span>
                          {item.description && <small className="muted">{item.description}</small>}
                        </span>
                        <span className="menu-price">{item.price}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
          </div>
        </section>
      ))}

      <section className="card">
        <p className="muted" style={{ marginTop: 0 }}><em>All prices are in XCG (Curaçao Guilder).</em></p>
        <p className="muted"><em>Some items on the physical menu board are not listed here. Please ask your server for the full selection.</em></p>
        <p className="muted">Source: {info.menu.source}</p>
        <p style={{ margin: 0 }}>
          Reservations and questions:{' '}
          <a className="accent" href={info.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp {info.phone}
          </a>
        </p>
      </section>
    </div>
  );
}
