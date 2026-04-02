import { useState, type FormEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Link,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, Navigate, useNavigate } from "react-router-dom";
import { ApiError } from "../api";
import { useAdminAuth } from "../auth/AdminAuthContext";
import { getMockAdminCredentials, isAdminMockEnabled } from "../auth/adminMock";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";

export default function Admin() {
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAdminAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [keepSignedIn, setKeepSignedIn] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  if (isAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setErrorMessage("");
    setErrorModalOpen(false);

    try {
      await login({ username, password, rememberMe: keepSignedIn });
      setSnackbarOpen(true);
      window.setTimeout(() => navigate("/admin/dashboard"), 350);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        const detail =
          typeof error.data === "object" &&
          error.data !== null &&
          "detail" in error.data &&
          typeof error.data.detail === "string"
            ? error.data.detail
            : "Invalid credentials";

        setErrorMessage(detail);
        setPassword("");
        setErrorModalOpen(true);
        return;
      }

      setErrorMessage("Login failed. Check the API base URL and try again.");
      setErrorModalOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <PageSeo
        title="Admin Login"
        description="Administrator portal login for PLC Automation dashboard access."
      />

      <Box sx={{ backgroundColor: "#EEF1F5", py: { xs: 7, md: 10 } }}>
        <Container maxWidth="sm">
          <Typography variant="h4" textAlign="center" sx={{ mb: 1 }}>
            Welcome Back
          </Typography>
          <Typography textAlign="center" sx={{ color: "text.secondary", mb: 4.5 }}>
            Enter your credentials to access the admin panel
          </Typography>

          <Card sx={{ borderRadius: 2.5 }}>
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Typography variant="h5" sx={{ mb: 1 }}>
                Administrator Login
              </Typography>
              <Typography sx={{ color: "text.secondary", mb: 3 }}>
                Unauthorized access to this portal is strictly prohibited.
              </Typography>

              <Stack spacing={2} component="form" onSubmit={handleSubmit}>
                {isAdminMockEnabled() ? (
                  <Alert severity="info" variant="outlined">
                    Local dev login enabled. Username: <strong>{getMockAdminCredentials().username}</strong> | Password:{" "}
                    <strong>{getMockAdminCredentials().password}</strong>
                  </Alert>
                ) : null}
                <TextField
                  label="Username"
                  placeholder="admin"
                  fullWidth
                  required
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                />

                <Box>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.8 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Password
                    </Typography>
                    <Link component={RouterLink} to="/contact" underline="hover" sx={{ fontSize: "0.8rem" }}>
                      Forgot password?
                    </Link>
                  </Stack>
                  <TextField type="password" fullWidth required value={password} onChange={(event) => setPassword(event.target.value)} />
                </Box>

                <FormControlLabel
                  control={<Checkbox size="small" checked={keepSignedIn} onChange={(event) => setKeepSignedIn(event.target.checked)} />}
                  label={
                    <Typography variant="body2" sx={{ color: "text.secondary" }}>
                      Keep me signed in for 30 days
                    </Typography>
                  }
                />

                <Button variant="contained" size="large" fullWidth sx={{ mt: 1 }} type="submit" disabled={submitting}>
                  {submitting ? "Signing In..." : "Sign In to Dashboard"}
                </Button>

                <Box sx={{ p: 1.5, borderRadius: 1.5, backgroundColor: "#F4F6F8", border: "1px solid #E2E8F0" }}>
                  <Typography variant="caption" sx={{ color: "text.secondary", display: "block", textAlign: "center" }}>
                    Need help accessing your account? Contact the
                  </Typography>
                  <Typography variant="caption" sx={{ display: "block", textAlign: "center", fontWeight: 700 }}>
                    IT Support Desk
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Stack spacing={1.5} sx={{ mt: 4, textAlign: "center", color: "text.secondary" }}>
            <Typography variant="caption" sx={{ letterSpacing: 1 }}>
              SECURE ADMIN GATEWAY V2.4.0
            </Typography>
            <Typography variant="caption">System Status: Optimal | 256-bit SSL Encrypted</Typography>
            <Stack direction="row" spacing={2} justifyContent="center" sx={{ pt: 1.5 }}>
              <Link component={RouterLink} to="/privacy-policy" underline="hover" variant="caption">
                Privacy Policy
              </Link>
              <Link component={RouterLink} to="/terms" underline="hover" variant="caption">
                Terms of Service
              </Link>
              <Link component={RouterLink} to="/disclaimer" underline="hover" variant="caption">
                Audit Logs
              </Link>
              <Link component={RouterLink} to="/contact" underline="hover" variant="caption">
                Help Center
              </Link>
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3500}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert onClose={() => setSnackbarOpen(false)} severity="success" variant="filled">
          Login successful. Redirecting to the admin dashboard.
        </Alert>
      </Snackbar>

      <Dialog open={errorModalOpen} onClose={() => setErrorModalOpen(false)} fullWidth maxWidth="xs">
        <DialogTitle>Login failed</DialogTitle>
        <DialogContent>
          <Typography sx={{ color: "text.secondary" }}>
            {errorMessage || "Invalid credentials. Please log in again."}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setErrorModalOpen(false)} variant="contained" autoFocus>
            Try again
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
}
