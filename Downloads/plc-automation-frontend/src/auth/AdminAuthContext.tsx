import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { ApiError, adminLogin } from "../api";
import { clearAdminToken, getAdminToken, setAdminToken } from "./adminAuth";
import { type DemoAdminUser } from "./demoAdminUsers";
import { getDemoAdminUserByToken, isAdminMockEnabled, loginWithMockAdmin } from "./adminMock";

type AdminLoginParams = {
  username: string;
  password: string;
  rememberMe: boolean;
};

type AdminAuthContextValue = {
  token: string | null;
  isAuthenticated: boolean;
  currentUser: DemoAdminUser | null;
  authMode: "backend" | "demo";
  login: (params: AdminLoginParams) => Promise<string>;
  logout: () => void;
  runAuthorized: <T>(request: (token: string) => Promise<T>) => Promise<T>;
};

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const initialToken = getAdminToken();
  const initialDemoUser = initialToken && initialToken.startsWith("mock-admin-jwt-token") ? getDemoAdminUserByToken(initialToken) : null;
  const [token, setToken] = useState<string | null>(initialToken);
  const [currentUser, setCurrentUser] = useState<DemoAdminUser | null>(initialDemoUser);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      token,
      isAuthenticated: Boolean(token),
      currentUser,
      authMode: token?.startsWith("mock-admin-jwt-token") ? "demo" : "backend",
      async login({ username, password, rememberMe }) {
        const trimmedUsername = username.trim();
        const jwt = isAdminMockEnabled()
          ? await loginWithMockAdmin(trimmedUsername, password)
          : await adminLogin(trimmedUsername, password, {
              lang: "en",
              country: "SG",
            });

        setAdminToken(jwt, rememberMe);
        setToken(jwt);
        setCurrentUser(jwt.startsWith("mock-admin-jwt-token") ? getDemoAdminUserByToken(jwt) : null);
        return jwt;
      },
      logout() {
        clearAdminToken();
        setToken(null);
        setCurrentUser(null);
      },
      async runAuthorized<T>(request: (currentToken: string) => Promise<T>) {
        const currentToken = token ?? getAdminToken();

        if (!currentToken) {
          clearAdminToken();
          setToken(null);
          setCurrentUser(null);
          throw new Error("Missing admin token");
        }

        if (currentToken.startsWith("mock-admin-jwt-token")) {
          throw new Error("Demo session cannot call live backend admin endpoints.");
        }

        try {
          return await request(currentToken);
        } catch (error) {
          if (error instanceof ApiError && (error.status === 401 || error.status === 403)) {
            clearAdminToken();
            setToken(null);
            setCurrentUser(null);
          }

          throw error;
        }
      },
    }),
    [currentUser, token]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const context = useContext(AdminAuthContext);

  if (!context) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }

  return context;
}
