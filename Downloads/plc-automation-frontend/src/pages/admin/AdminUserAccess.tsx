import { useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  FormControlLabel,
  Grid,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import {
  createEmptyPermissions,
  getDemoAdminUsers,
  permissionDefinitions,
  saveDemoAdminUsers,
  type DemoAdminUser,
  type PermissionKey,
  type PermissionState,
} from "../../auth/demoAdminUsers";

export default function AdminUserAccess() {
  const [users, setUsers] = useState<DemoAdminUser[]>(() => getDemoAdminUsers());
  const [form, setForm] = useState({ name: "", username: "", defaultPassword: "" });
  const [draftPermissions, setDraftPermissions] = useState<PermissionState>(() => createEmptyPermissions());
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const totalEnabledPermissions = useMemo(
    () => Object.values(draftPermissions).filter(Boolean).length,
    [draftPermissions]
  );

  const handleCreateUser = () => {
    if (!form.name.trim() || !form.username.trim() || !form.defaultPassword.trim()) {
      setStatusMessage("Name, username, and default password are required before creating a user.");
      return;
    }

    const nextUser: DemoAdminUser = {
      id: Date.now(),
      name: form.name.trim(),
      username: form.username.trim(),
      defaultPassword: form.defaultPassword,
      active: true,
      permissions: { ...draftPermissions },
    };

    setUsers((current) => {
      const updatedUsers = [nextUser, ...current];
      saveDemoAdminUsers(updatedUsers);
      return updatedUsers;
    });
    setForm({ name: "", username: "", defaultPassword: "" });
    setDraftPermissions(createEmptyPermissions());
    setStatusMessage(`Created user ${nextUser.username} with ${totalEnabledPermissions} enabled permissions.`);
  };

  const toggleUserPermission = (userId: number, permission: PermissionKey) => {
    setUsers((current) => {
      const updatedUsers = current.map((user) =>
        user.id === userId
          ? {
              ...user,
              permissions: {
                ...user.permissions,
                [permission]: !user.permissions[permission],
              },
            }
          : user
      );
      saveDemoAdminUsers(updatedUsers);
      return updatedUsers;
    });
  };

  const toggleUserActive = (userId: number) => {
    setUsers((current) => {
      const updatedUsers = current.map((user) =>
        user.id === userId
          ? {
              ...user,
              active: !user.active,
            }
          : user
      );
      saveDemoAdminUsers(updatedUsers);
      return updatedUsers;
    });
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>User Access Control</Typography>
        <Typography sx={{ color: "text.secondary", maxWidth: 900 }}>
          This page gives the master admin a dedicated place to create new users, assign default credentials, and turn service access on or off. For now this is persisted in browser storage for demo purposes only, so users created here can log in locally on this browser until we replace it with backend RBAC.
        </Typography>
      </Box>

      {statusMessage ? <Alert severity="info">{statusMessage}</Alert> : null}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, xl: 5 }}>
          <Card>
            <CardContent>
              <Stack spacing={2.5}>
                <Box>
                  <Typography variant="h5" sx={{ mb: 0.8 }}>Create New Admin User</Typography>
                  <Typography sx={{ color: "text.secondary" }}>
                    Set an initial username and temporary password, then enable only the services this user should be able to access.
                  </Typography>
                </Box>

                <TextField
                  label="Display name"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                />
                <TextField
                  label="Username"
                  value={form.username}
                  onChange={(event) => setForm((current) => ({ ...current, username: event.target.value }))}
                />
                <TextField
                  label="Default password"
                  type="password"
                  value={form.defaultPassword}
                  onChange={(event) => setForm((current) => ({ ...current, defaultPassword: event.target.value }))}
                  helperText="For production, the backend should hash this immediately and force a password reset on first login."
                />

                <Box>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.25 }}>
                    <Typography variant="h6">Default Permissions</Typography>
                    <Chip label={`${totalEnabledPermissions} enabled`} color="primary" />
                  </Stack>
                  <Stack spacing={1.2}>
                    {permissionDefinitions.map((permission) => (
                      <Box key={permission.key} sx={{ border: "1px solid #E2E8F0", borderRadius: 2, p: 1.5 }}>
                        <FormControlLabel
                          control={
                            <Switch
                              checked={draftPermissions[permission.key]}
                              onChange={() =>
                                setDraftPermissions((current) => ({
                                  ...current,
                                  [permission.key]: !current[permission.key],
                                }))
                              }
                            />
                          }
                          label={<Typography sx={{ fontWeight: 700 }}>{permission.label}</Typography>}
                          sx={{ alignItems: "flex-start", m: 0 }}
                        />
                        <Typography sx={{ color: "text.secondary", fontSize: 14, pl: 6.5 }}>
                          {permission.description}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Box>

                <Button variant="contained" size="large" onClick={handleCreateUser}>
                  Create User
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, xl: 7 }}>
          <Stack spacing={2.5}>
            {users.map((user) => (
              <Card key={user.id}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={2} sx={{ mb: 2 }}>
                    <Box>
                      <Typography variant="h5">{user.name}</Typography>
                      <Typography sx={{ color: "text.secondary" }}>
                        Username: {user.username} | Default password: {user.defaultPassword}
                      </Typography>
                    </Box>
                    <Stack direction="row" spacing={1.25} alignItems="center">
                      <Chip label={user.active ? "Active" : "Disabled"} color={user.active ? "success" : "default"} />
                      <FormControlLabel
                        control={<Switch checked={user.active} onChange={() => toggleUserActive(user.id)} />}
                        label="Access"
                        sx={{ m: 0 }}
                      />
                    </Stack>
                  </Stack>

                  <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "repeat(2, 1fr)" }, gap: 1.5 }}>
                    {permissionDefinitions.map((permission) => (
                      <Box key={permission.key} sx={{ borderRadius: 2, border: "1px solid #E2E8F0", p: 1.4, backgroundColor: "#FBFCFE" }}>
                        <Stack direction="row" justifyContent="space-between" spacing={2} alignItems="flex-start">
                          <Box>
                            <Typography sx={{ fontWeight: 700 }}>{permission.label}</Typography>
                            <Typography sx={{ color: "text.secondary", fontSize: 13 }}>
                              {permission.description}
                            </Typography>
                          </Box>
                          <Switch
                            checked={user.permissions[permission.key]}
                            onChange={() => toggleUserPermission(user.id, permission.key)}
                            disabled={!user.active}
                          />
                        </Stack>
                      </Box>
                    ))}
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Grid>
      </Grid>

      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 1.25 }}>Recommended improvement</Typography>
          <Typography sx={{ color: "text.secondary", mb: 1 }}>
            Toggles work well for fine-grained control, but a better long-term setup is role templates plus per-user overrides.
          </Typography>
          <Typography sx={{ color: "text.secondary" }}>
            Suggested model: `Master Admin`, `Operations`, `Content Manager`, `Approver`, then use toggles only when you need exceptions. That keeps permissions easier to reason about and reduces mistakes.
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
