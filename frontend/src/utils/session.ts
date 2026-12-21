// Keeps the signed-in username in localStorage, so a reload keeps you signed in.
// Frontend-only phase: this will be replaced by a real session once the backend exists.

const USERNAME_KEY = 'fog.username';

export function loadUsername(): string | null {
  return localStorage.getItem(USERNAME_KEY);
}

export function saveUsername(username: string | null): void {
  if (username === null) {
    localStorage.removeItem(USERNAME_KEY);
  } else {
    localStorage.setItem(USERNAME_KEY, username);
  }
}
