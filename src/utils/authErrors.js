/** Closing the window is a choice, not a failure: nothing to show. */
const DISMISSED = new Set(['auth/popup-closed-by-user', 'auth/cancelled-popup-request']);

const ERROR_KEYS = {
  'auth/popup-blocked': 'errorPopupBlocked',
  'auth/network-request-failed': 'errorNetwork',
  'auth/user-mismatch': 'errorWrongAccount',
};

/**
 * The `deleteAccount.*` translation key that explains [error] to the visitor,
 * or null when they closed the sign-in window themselves.
 */
export function authErrorKey(error) {
  if (DISMISSED.has(error?.code)) return null;
  return ERROR_KEYS[error?.code] ?? 'errorGeneric';
}
