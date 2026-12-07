// client/App.tsx
import { useCallback, useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  cancelReservation, createReservation,
  getAnnouncement, getEvents,
} from './api';
import type { EventView, ReservationReceipt } from './api';
import { filterEvents } from './search';
import { friendlyError } from './errors';

const MAX_SEATS = 5;
const eventDate = new Intl.DateTimeFormat('en', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
const eventTime = new Intl.DateTimeFormat('en', {
  hour: 'numeric', minute: '2-digit', timeZone: 'UTC', timeZoneName: 'short',
});

function formatEventStart(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  const day = eventDate.format(date);
  return value.includes('T') ? `${day} · ${eventTime.format(date)}` : day;
}

type Status = { message: string; error: boolean };

export function App() {
  // React state holds UI values, never authoritative D1 inventory.
  const [events, setEvents] = useState<EventView[]>([]);
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [seatCount, setSeatCount] = useState('1');
  const [cancelId, setCancelId] = useState('');
  const [cancelToken, setCancelToken] = useState('');
  const [receipt, setReceipt] = useState<ReservationReceipt | null>(null);
  const [announcement, setAnnouncement] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<Status>({
    message: 'Loading events...', error: false,
  });

  const visibleEvents = useMemo(
    () => filterEvents(events, search), [events, search]
  );
  const selectedEvent = events.find(event => event.id === selectedId);

  const refreshEvents = useCallback(async () => {
    setLoading(true);
    try {
      const latest = await getEvents(); // real Worker API → D1
      setEvents(latest);
    } finally {
      setLoading(false);
    }
  }, []);

  // The real API is called on page load, not replaced with demo fixtures.
  useEffect(() => {
    void refreshEvents()
      .then(() => setStatus({ message: 'Ready to search.', error: false }))
      .catch(error => setStatus({ message: friendlyError(error, 'load'), error: true }));
    void getAnnouncement()
      .then(setAnnouncement)
      .catch(() => setAnnouncement(null)); // optional KV text
  }, [refreshEvents]);

  async function handleReserve(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    if (!selectedId) {
      setStatus({ message: 'Choose an event first.', error: true });
      return;
    }
    const quantity = Number(seatCount);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (seatCount.trim() === '' || !Number.isInteger(quantity) ||
        quantity < 1 || quantity > MAX_SEATS || !validEmail) {
      setStatus({
        message: `Enter a valid email and 1–${MAX_SEATS} whole-number seats.`,
        error: true,
      });
      return;
    }

    setBusy(true);
    setStatus({ message: 'Sending reservation...', error: false });
    try {
      const result = await createReservation({
        eventId: selectedId, email: email.trim(), seatCount: quantity,
      });
      // Only the server's successful 201 receipt establishes success.
      setReceipt(result);
      setCancelId(result.reservationId);
      setCancelToken(result.cancelToken); // temporary React state only
      setStatus({ message: 'Reservation confirmed.', error: false });
      try {
        await refreshEvents();
      } catch {
        setStatus({
          message: 'Reservation succeeded, but availability refresh failed.',
          error: true,
        });
      }
    } catch (error) {
      setStatus({ message: friendlyError(error, 'reserve'), error: true });
    } finally {
      setBusy(false);
    }
  }

  async function handleCancel(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const id = cancelId.trim();
    const code = cancelToken.trim();
    if (!id || !code) {
      setStatus({ message: 'Enter ID and private code.', error: true });
      return;
    }
    setBusy(true);
    setStatus({ message: 'Cancelling reservation...', error: false });
    try {
      await cancelReservation(id, code);
      setCancelId('');
      setCancelToken(''); // remove secret after successful use
      setReceipt(null);  // remove the previously revealed secret
      setStatus({
        message: 'Reservation cancelled; refreshing availability...',
        error: false,
      });
      try {
        await refreshEvents();
      } catch {
        setStatus({
          message: 'Cancellation succeeded, but refresh failed.',
          error: true,
        });
      }
    } catch (error) {
      setStatus({ message: friendlyError(error, 'cancel'), error: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="container wordmark">
          <span className="ticket-mark" aria-hidden="true" />
          Global Event Tickets
        </div>
      </header>
      <main className="container">
        <div className="hero">
          <h1>Global Event<br className="hero-break" /> Tickets</h1>
          <p>Find your next event and book up to five seats together.</p>
        </div>
        {announcement && <p className="announcement" aria-label="Announcement">{announcement}</p>}
        <div className="booking-layout">
          <section className="events-panel" aria-labelledby="find-title">
            <h2 id="find-title">Find an event</h2>
            <label htmlFor="event-search">Search events by title</label>
            <input
              id="event-search" type="search" autoComplete="off"
              placeholder="e.g. concert" value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <div className="event-list" aria-label="Matching events">
              {loading ? <p className="event-message">Loading events...</p> :
                visibleEvents.length === 0 ? <p className="event-message">No matching events.</p> :
                visibleEvents.map(event => (
                  <button
                    key={event.id} type="button" className="event-button"
                    aria-pressed={selectedId === event.id}
                    disabled={event.remainingSeats <= 0 || busy}
                    onClick={() => setSelectedId(event.id)}
                  >
                    <span className="event-copy">
                      <strong>{event.title}</strong>
                      <time dateTime={event.startsAt}>{formatEventStart(event.startsAt)}</time>
                    </span>
                    <span className="availability">
                      {event.remainingSeats > 0 ? `${event.remainingSeats} seats left` : 'Sold out'}
                    </span>
                  </button>
                ))}
            </div>
          </section>

          <div className="booking-sidebar">
            <section className="panel" aria-labelledby="reserve-title">
              <h2 id="reserve-title">Reserve seats</h2>
              <p className="selection" aria-live="polite">
                {selectedEvent ? `Selected: ${selectedEvent.title}` : 'Choose an event to get started.'}
              </p>
              <form onSubmit={handleReserve}>
                <label htmlFor="email">Email</label>
                <input
                  id="email" type="email" autoComplete="email" required
                  value={email} onChange={e => setEmail(e.target.value)}
                />
                <label htmlFor="seat-count">Number of seats (1–{MAX_SEATS})</label>
                <input
                  id="seat-count" type="number" min={1} max={MAX_SEATS}
                  step={1} required value={seatCount}
                  onChange={e => setSeatCount(e.target.value)}
                />
                <button type="submit" disabled={busy || !selectedEvent}>
                  {busy ? 'Working...' : 'Reserve'}
                </button>
              </form>
              {receipt && (
                <p className="private-code" aria-label="Reservation confirmation">
                  Reserved {receipt.seatCount} seat(s). ID: {receipt.reservationId}.
                  {' '}Your private cancellation code: {receipt.cancelToken}.
                  {' '}Keep it safe and redact screenshots.
                </p>
              )}
            </section>

            <section className="panel cancellation" aria-labelledby="cancel-title">
              <h2 id="cancel-title">Cancel a reservation</h2>
              <form onSubmit={handleCancel}>
                <label htmlFor="cancel-id">Reservation ID</label>
                <input
                  id="cancel-id" required value={cancelId}
                  onChange={e => setCancelId(e.target.value)}
                />
                <label htmlFor="cancel-token">Private cancellation code</label>
                <input
                  id="cancel-token" type="password" required autoComplete="off"
                  value={cancelToken} onChange={e => setCancelToken(e.target.value)}
                />
                <button type="submit" disabled={busy}>
                  {busy ? 'Working...' : 'Cancel reservation'}
                </button>
              </form>
            </section>

            <p className="status" role="status" aria-live="polite"
               data-kind={status.error ? 'error' : 'info'}>
              {status.message}
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
