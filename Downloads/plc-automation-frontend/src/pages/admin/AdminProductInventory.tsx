import { FileDownloadOutlined, UploadFileOutlined } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { adminDownloadLogs, adminUploadProductsBatch } from "../../api";
import { useAdminAuth } from "../../auth/AdminAuthContext";

function downloadBlob(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  window.URL.revokeObjectURL(url);
}

export default function AdminProductInventory() {
  const { authMode, currentUser, runAuthorized } = useAdminAuth();
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [logDate, setLogDate] = useState("");
  const [uploading, setUploading] = useState(false);
  const [downloadingLogs, setDownloadingLogs] = useState(false);
  const [batchResult, setBatchResult] = useState<{ processed: number; message: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState("");

  const handleBatchUpload = async () => {
    if (!csvFile) {
      setError("Select a CSV file before uploading.");
      return;
    }

    try {
      setUploading(true);
      setError(null);
      const response = await runAuthorized((token) => adminUploadProductsBatch(csvFile, { token }));
      setBatchResult(response);
      setSnackbar(response.message);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Failed to upload CSV batch.");
    } finally {
      setUploading(false);
    }
  };

  const handleDownloadLogs = async () => {
    try {
      setDownloadingLogs(true);
      setError(null);
      const blob = await runAuthorized((token) => adminDownloadLogs(logDate || undefined, { token }));
      downloadBlob(blob, `admin_logs_${logDate || "latest"}.log`);
      setSnackbar("Admin logs downloaded successfully.");
    } catch (downloadError) {
      setError(downloadError instanceof Error ? downloadError.message : "Failed to download admin logs.");
    } finally {
      setDownloadingLogs(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h4" sx={{ mb: 0.7 }}>Bulk Product Upload</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          Calls POST /api/admin/products/batch with the authenticated JWT and lets you download logs from GET /api/admin/admin_logs.
        </Typography>
      </Box>

      {authMode === "demo" ? (
        <Alert severity="info">
          Demo session active for <strong>{currentUser?.username ?? "local user"}</strong>. CSV upload and log download require a real backend JWT, so this page is read-only in demo mode.
        </Alert>
      ) : null}

      {error ? <Alert severity="error">{error}</Alert> : null}

      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1fr) 320px" }, gap: 3 }}>
        <Card>
          <CardContent>
            <Stack spacing={2.5}>
              <Typography variant="h5">Upload Product CSV</Typography>
              <Button component="label" variant="outlined" startIcon={<UploadFileOutlined />}>
                {csvFile ? `Selected: ${csvFile.name}` : "Choose CSV file"}
                <input hidden type="file" accept=".csv,text/csv" onChange={(event) => setCsvFile(event.target.files?.[0] ?? null)} />
              </Button>
              <Button variant="contained" onClick={handleBatchUpload} disabled={authMode === "demo" || uploading || !csvFile}>
                {uploading ? "Uploading batch..." : "Process CSV Batch"}
              </Button>
              {uploading ? <CircularProgress size={24} /> : null}
              {batchResult ? <Alert severity="success">Processed rows: {batchResult.processed}. {batchResult.message}</Alert> : null}
            </Stack>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Stack spacing={2.5}>
              <Typography variant="h5">Admin Log Download</Typography>
              <TextField
                label="Log date"
                type="date"
                InputLabelProps={{ shrink: true }}
                value={logDate}
                onChange={(event) => setLogDate(event.target.value)}
                helperText="Optional. Leave empty to request the latest available log file."
              />
              <Button variant="outlined" startIcon={<FileDownloadOutlined />} onClick={handleDownloadLogs} disabled={authMode === "demo" || downloadingLogs}>
                {downloadingLogs ? "Downloading..." : "Download Admin Logs"}
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h5" sx={{ mb: 1.5 }}>What this page is wired to</Typography>
          <Stack spacing={1}>
            <Typography sx={{ color: "text.secondary" }}>1. POST /api/admin/products/batch for CSV batch ingestion.</Typography>
            <Typography sx={{ color: "text.secondary" }}>2. GET /api/admin/admin_logs for authenticated log download.</Typography>
            <Typography sx={{ color: "text.secondary" }}>
              The README does not define a separate admin inventory listing endpoint, so this page focuses on the two backend actions the admin backend currently exposes for inventory operations.
            </Typography>
          </Stack>
        </CardContent>
      </Card>

      <Snackbar open={Boolean(snackbar)} autoHideDuration={3500} onClose={() => setSnackbar("")}>
        <Alert severity="success" variant="filled" onClose={() => setSnackbar("")}>
          {snackbar}
        </Alert>
      </Snackbar>
    </Stack>
  );
}
