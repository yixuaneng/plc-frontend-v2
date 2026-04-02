import { findDemoAdminUser, getDemoAdminUsers } from "./demoAdminUsers";

const MOCK_ADMIN_USERNAME = "krish";
const MOCK_ADMIN_PASSWORD = "Krish123!";
const MOCK_ADMIN_TOKEN = "mock-admin-jwt-token";

export function isAdminMockEnabled() {
  return import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN_MOCK === "true";
}

export function getMockAdminCredentials() {
  return {
    username: MOCK_ADMIN_USERNAME,
    password: MOCK_ADMIN_PASSWORD,
  };
}

export async function loginWithMockAdmin(username: string, password: string) {
  await new Promise((resolve) => window.setTimeout(resolve, 450));

  const demoUser = findDemoAdminUser(username, password);

  if (demoUser) {
    return `mock-admin-jwt-token:${demoUser.username}`;
  }

  if (username === MOCK_ADMIN_USERNAME && password === MOCK_ADMIN_PASSWORD) {
    return `${MOCK_ADMIN_TOKEN}:${username}`;
  }

  throw new Error("Invalid credentials");
}

export function getDemoAdminUserByToken(token: string) {
  const username = token.split(":")[1];
  if (!username) {
    return getDemoAdminUsers().find((user) => user.username === MOCK_ADMIN_USERNAME) ?? null;
  }

  return getDemoAdminUsers().find((user) => user.username === username) ?? null;
}
