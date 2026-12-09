const TOKEN_KEY = "token";
const CHANGE_EVENT = "token-change";

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function saveToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

// Для useSyncExternalStore: подписка на изменения токена
export function subscribeToken(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

// Открыть окно входа из любого места (например, с кнопки «Добавить курс»)
const OPEN_AUTH_EVENT = "auth-open";

export function openAuth() {
  window.dispatchEvent(new Event(OPEN_AUTH_EVENT));
}

export function subscribeOpenAuth(callback: () => void) {
  window.addEventListener(OPEN_AUTH_EVENT, callback);
  return () => window.removeEventListener(OPEN_AUTH_EVENT, callback);
}
