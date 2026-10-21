import info from '../data/papai-info.json';

export function RestaurantCard() {
  return (
    <section>
      <h2>{info.name}</h2>
      <p className="muted" style={{ marginTop: 0 }}>{info.type}</p>
      <p>{info.address}</p>
      <ul className="stat-list">
        {info.hours_by_day.map((slot) => (
          <li key={slot.days}><span>{slot.days}</span><strong>{slot.hours}</strong></li>
        ))}
      </ul>
      <p>
        Reservations:{' '}
        <a className="accent" href={info.whatsapp} target="_blank" rel="noopener noreferrer">{info.phone}</a>
      </p>
    </section>
  );
}
