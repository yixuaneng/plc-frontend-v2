import { FileDownloadOutlined } from "@mui/icons-material";
import { Alert, Box, Button, Card, CardContent, Snackbar, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { adminDownloadLogs } from "../../api";
import { useAdminAuth } from "../../auth/AdminAuthContext";

function downloadBlob(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

export default function AdminImportLogs() {
  const { runAuthorized } = useAdminAuth();
  const [date, setDate] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      setError(null);
      const blob = await runAuthorized((token) => adminDownloadLogs(date || undefined, { token }));
      downloadBlob(blob, `admin_logs_${date || "latest"}.log`);
      setSnackbarOpen(true);
    } catch (downloadError) {
      setError(downloadError instanceof Error ? downloadError.message : "Failed to download logs.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>Import Logs</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          Downloads log files through `GET /api/admin/admin_logs`. The backend may return `403` for non-admin users or `404` when a log file is missing.
        </Typography>
      </Box>

      {error ? <Alert severity="error">{error}</Alert> : null}

      <Card>
        <CardContent>
          <Stack spacing={2.5} sx={{ maxWidth: 420 }}>
            <TextField
              label="Log date"
              type="date"
              InputLabelProps={{ shrink: true }}
              value={date}
              onChange={(event) => setDate(event.target.value)}
              helperText="Optional. Format: YYYY-MM-DD"
            />
            <Button variant="contained" startIcon={<FileDownloadOutlined />} onClick={handleDownload} disabled={downloading}>
              {downloading ? "Downloading..." : "Download Admin Log"}
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar open={snackbarOpen} autoHideDuration={3000} onClose={() => setSnackbarOpen(false)}>
        <Alert variant="filled" severity="success" onClose={() => setSnackbarOpen(false)}>
          Log file downloaded successfully.
        </Alert>
      </Snackbar>
    </Stack>
  );
}
