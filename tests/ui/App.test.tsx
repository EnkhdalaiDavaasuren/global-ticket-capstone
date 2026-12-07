import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../client/App';
import {
  ApiError, UnreadableReservationReceipt, cancelReservation, createReservation, getAnnouncement, getEvents,
} from '../../client/api';
import type { EventView } from '../../client/api';
import { filterEvents } from '../../client/search';

vi.mock('../../client/api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../../client/api')>()),
  getEvents: vi.fn(), getAnnouncement: vi.fn(), createReservation: vi.fn(), cancelReservation: vi.fn(),
}));
const fixtures: EventView[] = [
  { id: 'evt-1', title: 'Concert', startsAt: '2027-03-01', remainingSeats: 10 },
  { id: 'evt-2', title: 'Workshop', startsAt: '2027-03-02', remainingSeats: 5 },
];
beforeEach(() => {
  vi.mocked(getEvents).mockResolvedValue(fixtures);
  vi.mocked(getAnnouncement).mockResolvedValue(null);
});
afterEach(() => { cleanup(); vi.resetAllMocks(); });

describe('v1.1 React browser', () => {
  it('does case-insensitive search and selects event', async () => {
    expect(filterEvents(fixtures, ' CON ')[0].id).toBe('evt-1');
    const u = userEvent.setup(); render(<App />);
    await screen.findByRole('button', { name: /Concert/ });
    await u.type(screen.getByRole('searchbox'), 'con');
    expect(screen.queryByRole('button', { name: /Workshop/ })).toBeNull();
    await u.click(screen.getByRole('button', { name: /Concert/ }));
    expect(screen.getByText('Selected: Concert')).toBeTruthy();
  });
  it('renders injected title as escaped text (not image)', async () => {
    vi.mocked(getEvents).mockResolvedValue([{ ...fixtures[0], title: '<img src=x onerror=alert(1)>' }]);
    const { container } = render(<App />);
    await screen.findByRole('button', { name: /<img src=x/ });
    expect(container.querySelector('img')).toBeNull();
  });
  it('reserves three seats and cancels with the private code', async () => {
    const u = userEvent.setup();
    vi.mocked(createReservation).mockResolvedValue({ reservationId: 'r-1', cancelToken: 'private', seatCount: 3 });
    vi.mocked(cancelReservation).mockResolvedValue(undefined);
    render(<App />);
    await u.click(await screen.findByRole('button', { name: /Concert/ }));
    await u.type(screen.getByLabelText('Email'), 'student@example.com');
    const quantity = screen.getByRole<HTMLInputElement>('spinbutton');
    expect(quantity.value).toBe('1');
    await u.clear(quantity);
    await u.type(quantity, '3');
    await u.click(screen.getByRole('button', { name: /^Reserve$/ }));
    await waitFor(() => expect(createReservation).toHaveBeenCalledWith({
      eventId: 'evt-1', email: 'student@example.com', seatCount: 3,
    }));
    expect((await screen.findByLabelText('Reservation confirmation')).textContent).toContain('Reserved 3 seat(s)');
    await u.click(screen.getByRole('button', { name: /^Cancel reservation$/ }));
    await waitFor(() => expect(cancelReservation).toHaveBeenCalledWith('r-1', 'private'));
    await waitFor(() => expect(screen.queryByLabelText('Reservation confirmation')).toBeNull());
    expect(vi.mocked(getEvents).mock.calls.length).toBeGreaterThanOrEqual(3);
    expect(screen.getByLabelText<HTMLInputElement>('Reservation ID').value).toBe('');
    expect(screen.getByLabelText<HTMLInputElement>('Private cancellation code').value).toBe('');
  });
  it.each(['0', '6', '2.5'])('rejects quantity %s', async (quantity) => {
    const u = userEvent.setup(); render(<App />);
    await u.click(await screen.findByRole('button', { name: /Concert/ }));
    await u.type(screen.getByLabelText('Email'), 'student@example.com');
    await u.clear(screen.getByLabelText(/Number of seats/));
    await u.type(screen.getByLabelText(/Number of seats/), quantity);
    expect(screen.getByLabelText<HTMLInputElement>(/Number of seats/).validity.valid).toBe(false);
    await u.click(screen.getByRole('button', { name: /^Reserve$/ }));
    expect(createReservation).not.toHaveBeenCalled();
  });
  it('shows 409 without inventing a successful booking', async () => {
    const u = userEvent.setup(); vi.mocked(createReservation).mockRejectedValue(new ApiError(409, 'Sold out'));
    render(<App />);
    await u.click(await screen.findByRole('button', { name: /Concert/ }));
    await u.type(screen.getByLabelText('Email'), 'student@example.com');
    await u.click(screen.getByRole('button', { name: /^Reserve$/ }));
    expect(await screen.findByText('Not enough seats are available.')).toBeTruthy();
    expect(screen.queryByLabelText('Reservation confirmation')).toBeNull();
  });

  it('shows an empty result and rejects invalid email', async () => {
    const u = userEvent.setup();
    render(<App />);
    await screen.findByRole('button', { name: /Concert/ });
    const search = screen.getByRole('searchbox');
    await u.tab();
    expect(document.activeElement).toBe(search);
    await u.type(search, 'nonexistent');
    expect(screen.getByText('No matching events.')).toBeTruthy();
    await u.clear(search);
    await u.click(screen.getByRole('button', { name: /Concert/ }));
    await u.type(screen.getByLabelText('Email'), 'invalid');
    await u.click(screen.getByRole('button', { name: /^Reserve$/ }));
    expect(createReservation).not.toHaveBeenCalled();
  });

  it.each([
    [new TypeError('private transport diagnostic'), 'Contact support before booking again.'],
    [new UnreadableReservationReceipt(), 'Reservation created, but the receipt is unreadable.'],
    [new ApiError(500, 'private server diagnostic', '6dc55b3d-eeee-4000-8000-7f1c6672db69'),
      'Request ID: 6dc55b3d-eeee-4000-8000-7f1c6672db69.'],
  ])('disables submissions while pending and gives safe failure feedback', async (error, feedback) => {
    let fail!: (reason: Error) => void;
    vi.mocked(createReservation).mockReturnValue(new Promise((_, reject) => { fail = reject; }));
    const u = userEvent.setup();
    render(<App />);
    await u.click(await screen.findByRole('button', { name: /Concert/ }));
    await u.type(screen.getByLabelText('Email'), 'student@example.invalid');
    await u.click(screen.getByRole('button', { name: /^Reserve$/ }));
    const buttons = screen.getAllByRole<HTMLButtonElement>('button', { name: 'Working...' });
    expect(buttons).toHaveLength(2);
    expect(buttons.every(button => button.disabled)).toBe(true);
    fail(error);
    await waitFor(() => expect(screen.getByRole('status').textContent).toContain(feedback));
    expect(screen.getByRole('status').textContent).not.toContain('private');
    expect(createReservation).toHaveBeenCalledTimes(1);
  });
});
