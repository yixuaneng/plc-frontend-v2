const ADMIN_TOKEN_STORAGE_KEY = "plc_admin_jwt";
const ADMIN_SESSION_TOKEN_STORAGE_KEY = "plc_admin_jwt_session";

export function getAdminToken() {
  return window.sessionStorage.getItem(ADMIN_SESSION_TOKEN_STORAGE_KEY) ?? window.localStorage.getItem(ADMIN_TOKEN_STORAGE_KEY);
}

export function setAdminToken(token: string, persist = true) {
  if (persist) {
    window.localStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
    window.sessionStorage.removeItem(ADMIN_SESSION_TOKEN_STORAGE_KEY);
    return;
  }

  window.sessionStorage.setItem(ADMIN_SESSION_TOKEN_STORAGE_KEY, token);
  window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
}

export function clearAdminToken() {
  window.localStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
  window.sessionStorage.removeItem(ADMIN_SESSION_TOKEN_STORAGE_KEY);
}

export function isAuthenticatedAdmin() {
  return Boolean(getAdminToken());
}
