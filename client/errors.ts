import { ApiError, UnreadableReservationReceipt } from './api';

type Action = 'load' | 'reserve' | 'cancel';

const uncertainOutcome: Record<Action, string> = {
  load: 'Could not load events. Refresh the page to try again.',
  reserve: 'We could not confirm your reservation. Contact support before booking again.',
  cancel: 'We could not confirm the cancellation. Contact support to check its status.',
};

export function friendlyError(error: unknown, action: Action): string {
  if (error instanceof UnreadableReservationReceipt) {
    return 'Reservation created, but the receipt is unreadable. Contact support.';
  }
  if (!(error instanceof ApiError)) return uncertainOutcome[action];
  if (error.status >= 500) {
    const reference = error.requestId ? ` Request ID: ${error.requestId}.` : '';
    return uncertainOutcome[action] + reference;
  }
  if (action === 'reserve') {
    if (error.status === 409) return 'Not enough seats are available.';
    if (error.status === 400) return 'Invalid reservation input.';
    if (error.status === 404) return 'That event no longer exists. Refresh the list.';
  }
  if (action === 'cancel') {
    if (error.status === 404) return 'Reservation not found or code invalid.';
    if (error.status === 400) return 'Check the reservation ID and private code.';
  }
  return `Request failed (HTTP ${error.status}).`;
}
