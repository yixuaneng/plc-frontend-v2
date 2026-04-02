import { ImageOutlined, PublishOutlined, StoreOutlined } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormControl,
  InputAdornment,
  InputLabel,
  LinearProgress,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { adminCreateProduct, getCountries, getManufacturers, type Country, type Manufacturer } from "../../api";
import { useAdminAuth } from "../../auth/AdminAuthContext";

const initialForm = {
  id: "",
  partNumber: "",
  name: "",
  imageUrl: "",
  description: "",
};

export default function AdminAddProduct() {
  const { runAuthorized } = useAdminAuth();
  const [form, setForm] = useState(initialForm);
  const [stockEnabled, setStockEnabled] = useState(true);
  const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedManufacturerId, setSelectedManufacturerId] = useState<number | "">("");
  const [selectedCountryIds, setSelectedCountryIds] = useState<number[]>([]);
  const [loadingMeta, setLoadingMeta] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    const loadMeta = async () => {
      try {
        setLoadingMeta(true);
        const [manufacturerData, countryData] = await Promise.all([getManufacturers(), getCountries()]);

        if (!active) {
          return;
        }

        setManufacturers(manufacturerData);
        setCountries(countryData);
      } catch (loadError) {
        if (!active) {
          return;
        }

        setError(loadError instanceof Error ? loadError.message : "Failed to load manufacturers and countries.");
      } finally {
        if (active) {
          setLoadingMeta(false);
        }
      }
    };

    void loadMeta();

    return () => {
      active = false;
    };
  }, []);

  const selectedManufacturer = useMemo(
    () => manufacturers.find((item) => item.id === selectedManufacturerId) ?? null,
    [manufacturers, selectedManufacturerId]
  );

  const completeness = useMemo(() => {
    const completedFields = [
      form.id,
      form.partNumber,
      form.name,
      form.imageUrl,
      form.description,
      selectedManufacturerId,
      selectedCountryIds.length,
    ].filter(Boolean).length;

    return Math.round((completedFields / 7) * 100);
  }, [form, selectedCountryIds.length, selectedManufacturerId]);

  const handleSubmit = async () => {
    if (!selectedManufacturer || selectedCountryIds.length === 0) {
      setError("Select at least one country and one manufacturer before publishing the product.");
      return;
    }

    const numericId = Number(form.id);
    if (!Number.isFinite(numericId)) {
      setError("Product ID must be a valid number.");
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      setSuccessMessage(null);

      const response = await runAuthorized((token) =>
        adminCreateProduct(
          {
            id: numericId,
            name: form.name.trim(),
            part_number: form.partNumber.trim(),
            manufacturer: selectedManufacturer,
            image_url: form.imageUrl.trim(),
            stock: stockEnabled,
            description: form.description.trim(),
          },
          selectedCountryIds,
          { token }
        )
      );

      setSuccessMessage(response.message);
      setForm(initialForm);
      setSelectedManufacturerId("");
      setSelectedCountryIds([]);
      setStockEnabled(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Failed to create product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>Add New Item</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          This form creates a product through `POST /api/admin/products` and uses the public manufacturers and countries endpoints to populate selections.
        </Typography>
      </Box>

      {error ? <Alert severity="error">{error}</Alert> : null}
      {successMessage ? <Alert severity="success">{successMessage}</Alert> : null}

      {loadingMeta ? (
        <Stack alignItems="center" sx={{ py: 8 }}>
          <CircularProgress />
        </Stack>
      ) : (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", xl: "minmax(0, 1fr) 340px" }, gap: 3 }}>
          <Stack spacing={2.5}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ mb: 2.5 }}>Core Identity</Typography>
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2 }}>
                  <TextField label="Internal Product ID" value={form.id} onChange={(event) => setForm((current) => ({ ...current, id: event.target.value }))} />
                  <TextField label="Manufacturer Part Number" value={form.partNumber} onChange={(event) => setForm((current) => ({ ...current, partNumber: event.target.value }))} />
                  <TextField label="Full Product Name" value={form.name} onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))} sx={{ gridColumn: { md: "1 / -1" } }} />
                </Box>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ mb: 2.5 }}>Visual & Marketing Assets</Typography>
                <TextField
                  label="Image URL Source"
                  placeholder="https://cdn.example.com/products/item.jpg"
                  fullWidth
                  value={form.imageUrl}
                  onChange={(event) => setForm((current) => ({ ...current, imageUrl: event.target.value }))}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <ImageOutlined sx={{ color: "text.secondary" }} />
                      </InputAdornment>
                    ),
                  }}
                />
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ mb: 2.5 }}>Product Description</Typography>
                <TextField
                  multiline
                  minRows={10}
                  fullWidth
                  value={form.description}
                  onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
                  placeholder="Start typing product specifications, feature highlights, and shipping details..."
                />
              </CardContent>
            </Card>
          </Stack>

          <Stack spacing={2.5}>
            <Card>
              <CardContent>
                <Typography variant="h5" sx={{ mb: 2 }}>Organization</Typography>
                <Box sx={{ p: 2, border: "1px solid #DCE3EF", borderRadius: 2.5, mb: 2.5 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Box>
                      <Typography sx={{ fontWeight: 700 }}>Immediate Stock</Typography>
                      <Typography sx={{ color: "text.secondary", fontSize: 13 }}>Maps to the `stock` boolean in the backend payload.</Typography>
                    </Box>
                    <Switch checked={stockEnabled} onChange={(event) => setStockEnabled(event.target.checked)} />
                  </Stack>
                </Box>
                <Stack spacing={1.5}>
                  <TextField
                    select
                    label="Select Manufacturer"
                    value={selectedManufacturerId}
                    onChange={(event) => setSelectedManufacturerId(Number(event.target.value))}
                  >
                    {manufacturers.map((manufacturer) => (
                      <MenuItem key={manufacturer.id} value={manufacturer.id}>
                        {manufacturer.name}
                      </MenuItem>
                    ))}
                  </TextField>

                  <FormControl>
                    <InputLabel id="country-label">Countries</InputLabel>
                    <Select
                      labelId="country-label"
                      multiple
                      value={selectedCountryIds}
                      input={<OutlinedInput label="Countries" />}
                      onChange={(event) => setSelectedCountryIds(event.target.value as number[])}
                      renderValue={(selected) =>
                        countries
                          .filter((country) => selected.includes(country.id))
                          .map((country) => country.code)
                          .join(", ")
                      }
                    >
                      {countries.map((country) => (
                        <MenuItem key={country.id} value={country.id}>
                          <ListItemText primary={`${country.name} (${country.code})`} />
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Stack>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Typography sx={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>Form Status</Typography>
                  <Box sx={{ borderRadius: 999, backgroundColor: "#DCEAFF", color: "primary.main", px: 1.2, py: 0.35, fontWeight: 800, fontSize: 12 }}>Create Product</Box>
                </Stack>
                <Stack spacing={2}>
                  <Box>
                    <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.8 }}>
                      <Typography sx={{ color: "text.secondary" }}>Completeness</Typography>
                      <Typography sx={{ fontWeight: 800 }}>{completeness}%</Typography>
                    </Stack>
                    <LinearProgress variant="determinate" value={completeness} sx={{ height: 7, borderRadius: 999 }} />
                  </Box>
                  <Typography sx={{ color: selectedManufacturer ? "success.main" : "text.secondary", fontWeight: 600 }}>
                    Manufacturer selected
                  </Typography>
                  <Typography sx={{ color: selectedCountryIds.length > 0 ? "success.main" : "text.secondary", fontWeight: 600 }}>
                    Country mappings selected
                  </Typography>
                  <Typography sx={{ color: form.description ? "success.main" : "text.secondary", fontWeight: 600 }}>
                    Product description ready
                  </Typography>
                  <Button variant="contained" startIcon={<PublishOutlined />} size="large" onClick={handleSubmit} disabled={submitting}>
                    {submitting ? "Publishing..." : "Publish Product"}
                  </Button>
                  <Button variant="outlined" startIcon={<StoreOutlined />} size="large" onClick={() => setForm(initialForm)}>
                    Clear Draft
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Box>
      )}
    </Stack>
  );
}
