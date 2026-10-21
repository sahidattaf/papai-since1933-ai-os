import info from '../../data/papai-info.json';

export const metadata = {
  title: 'Menu — Papai since 1933',
};

export default function MenuPage() {
  const { menu } = info;

  return (
    <div className="page-inner">
      <section className="card">
        <h1 className="accent" style={{ marginTop: 0 }}>Menu</h1>
        <p className="muted" style={{ margin: 0 }}>{info.type} • {info.hours}</p>
      </section>

      <div className="menu-notice" role="note">
        ⚠️ Sample menu structure. Final dishes and prices will be confirmed by Papai&apos;s team.
      </div>

      <div className="menu-grid">
        {menu.sections.map((section) => (
          <section key={section.name} className="card menu-section" aria-labelledby={`menu-${section.name}`}>
            <h2 id={`menu-${section.name}`} className="menu-section-title">{section.name}</h2>
            <p className="muted menu-section-description">{section.description}</p>
            <ul className="menu-items">
              {section.items.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <span className="menu-price">{item.price}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="card">
        <p style={{ margin: 0 }}>
          Questions about today&apos;s dishes?{' '}
          <a className="accent" href={info.whatsapp} target="_blank" rel="noopener noreferrer">
            Message Papai on WhatsApp ({info.phone})
          </a>
        </p>
      </section>
    </div>
  );
}
