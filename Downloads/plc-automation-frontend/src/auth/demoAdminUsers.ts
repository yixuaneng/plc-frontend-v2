const DEMO_ADMIN_USERS_STORAGE_KEY = "plc_demo_admin_users";

export const permissionDefinitions = [
  { key: "dashboard", label: "Dashboard access", description: "View admin quotes and approvals summary." },
  { key: "products_batch", label: "Batch uploads", description: "Upload product CSV files and process inventory batches." },
  { key: "products_create", label: "Create products", description: "Create single products through the admin product endpoint." },
  { key: "logs_download", label: "Download logs", description: "Access and download admin log files." },
  { key: "quotes_manage", label: "Manage quotes", description: "Read, create, update, and delete quote records." },
  { key: "approvals_manage", label: "Manage approvals", description: "Approve, reject, create, and delete approval items." },
  { key: "content_manage", label: "Manage content", description: "Create and update FAQs, blogs, jobs, and contact info." },
  { key: "config_manage", label: "System configuration", description: "Manage categories, manufacturers, countries, and other system settings." },
] as const;

export type PermissionKey = (typeof permissionDefinitions)[number]["key"];
export type PermissionState = Record<PermissionKey, boolean>;

export type DemoAdminUser = {
  id: number;
  name: string;
  username: string;
  defaultPassword: string;
  active: boolean;
  permissions: PermissionState;
};

export function createEmptyPermissions(): PermissionState {
  return permissionDefinitions.reduce((acc, item) => {
    acc[item.key] = false;
    return acc;
  }, {} as PermissionState);
}

const seededUsers: DemoAdminUser[] = [
  {
    id: 1,
    name: "krish",
    username: "krish",
    defaultPassword: "Krish123!",
    active: true,
    permissions: {
      dashboard: true,
      products_batch: true,
      products_create: true,
      logs_download: true,
      quotes_manage: true,
      approvals_manage: true,
      content_manage: true,
      config_manage: true,
    },
  },
  {
    id: 2,
    name: "Operations Lead",
    username: "ops_lead",
    defaultPassword: "TempOps#2026",
    active: true,
    permissions: {
      dashboard: true,
      products_batch: true,
      products_create: true,
      logs_download: false,
      quotes_manage: true,
      approvals_manage: false,
      content_manage: false,
      config_manage: false,
    },
  },
];

function persistDemoUsers(users: DemoAdminUser[]) {
  window.localStorage.setItem(DEMO_ADMIN_USERS_STORAGE_KEY, JSON.stringify(users));
}

export function getDemoAdminUsers() {
  const stored = window.localStorage.getItem(DEMO_ADMIN_USERS_STORAGE_KEY);
  if (!stored) {
    persistDemoUsers(seededUsers);
    return seededUsers;
  }

  try {
    return JSON.parse(stored) as DemoAdminUser[];
  } catch {
    persistDemoUsers(seededUsers);
    return seededUsers;
  }
}

export function saveDemoAdminUsers(users: DemoAdminUser[]) {
  persistDemoUsers(users);
  return users;
}

export function findDemoAdminUser(username: string, password: string) {
  return getDemoAdminUsers().find(
    (user) => user.active && user.username.toLowerCase() === username.toLowerCase() && user.defaultPassword === password
  );
}
