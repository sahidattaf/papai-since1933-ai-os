"use client";
import React, { useEffect, useState } from 'react';
import { ReservationForm, type Reservation } from '../../components/ReservationForm';
import { ReservationTable } from '../../components/ReservationTable';
import { clearReservations, loadReservations, saveReservation } from '../../lib/persistence';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import info from '../../data/papai-info.json';

function reservationMessage(r: Reservation) {
  const lines = [
    `Bon dia Papai! Reservation request for ${r.customerName}:`,
    `Date: ${r.reservationDate} at ${r.reservationTime}`,
    `Guests: ${r.guestCount}`,
    `Phone: ${r.phone}`,
  ];
  if (r.specialRequest) lines.push(`Request: ${r.specialRequest}`);
  return lines.join('\n');
}

export default function ReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [lastReservation, setLastReservation] = useState<Reservation | null>(null);

  useEffect(() => {
    async function bootstrap() {
      const loaded = await loadReservations();
      setReservations(loaded);
    }

    bootstrap();
  }, []);

  async function addReservation(r: Reservation) {
    const next = await saveReservation(r);
    setReservations(next);
    setLastReservation(r);
  }

  async function clearAll() {
    await clearReservations();
    setReservations([]);
  }

  return (
    <div>
      <section className="card">
        <h1 className="accent">Reservations</h1>
        <p className="muted">WhatsApp-ready reservation intake and staff confirmation workflow.</p>
        <p className="muted" style={{ marginBottom: 0 }}>
          Reservation line:{' '}
          <a className="accent" href={info.whatsapp} target="_blank" rel="noopener noreferrer">{info.phone}</a>
          {' '}• {info.hours}
        </p>
      </section>

      <div className="grid">
        <div>
          <ReservationForm onAdd={addReservation} />
          {lastReservation && (
            <div className="card whatsapp-confirm">
              <strong className="accent">Reservation saved</strong>
              <p className="muted" style={{ margin: 0 }}>
                Send the details to Papai on WhatsApp ({info.phone}) to confirm.
              </p>
              <a
                className="button button--primary"
                href={buildWhatsAppLink(info.phone, reservationMessage(lastReservation))}
                target="_blank"
                rel="noopener noreferrer"
              >
                Send via WhatsApp
              </a>
            </div>
          )}
        </div>

        <div>
          <ReservationTable items={reservations} onClear={clearAll} />
        </div>
      </div>
    </div>
  );
}
