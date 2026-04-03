import { useEffect, useMemo, useState } from "react";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, Navigate, useNavigate, useParams } from "react-router-dom";
import { getManufacturers, getProducts, type ProductPreview } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { catalogProductPages } from "../data/siteContent";

const statusColorMap: Record<string, "success" | "warning" | "error"> = {
  "In Stock": "success",
  Limited: "warning",
  Obsolete: "error",
};

const filterFieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    backgroundColor: "#F8FAFE",
    transition: "all 0.2s ease",
  },
  "& .MuiOutlinedInput-root:hover": {
    backgroundColor: "#FFFFFF",
  },
  "& .MuiOutlinedInput-root.Mui-focused": {
    backgroundColor: "#FFFFFF",
    boxShadow: "0 0 0 4px rgba(25, 118, 210, 0.08)",
  },
  "& .MuiInputLabel-root": {
    fontWeight: 500,
  },
};

type CatalogCardProduct = {
  name: string;
  brand: string;
  status: "In Stock" | "Limited" | "Obsolete";
  partNumber: string;
  description: string;
};

function normalizeText(value: string | null | undefined, fallback: string) {
  const normalized = value?.trim();
  return normalized && normalized.length > 0 ? normalized : fallback;
}

function toCatalogProducts(items: ProductPreview[]): CatalogCardProduct[] {
  return items.map((product, index) => {
    const brand = normalizeText(product.manufacturer?.name, "Unknown manufacturer");
    const partNumber = normalizeText(product.part_number, `N/A-${index + 1}`);
    const name = normalizeText(product.name, `${brand} ${partNumber}`);

    return {
      name,
      brand,
      partNumber,
      status: "In Stock",
      description: `Manufacturer: ${brand}`,
    };
  });
}

export default function Catalog() {
  const navigate = useNavigate();
  const { pageNo } = useParams();
  const currentPage = pageNo ? Number(pageNo) : 1;
  const [totalPages, setTotalPages] = useState(catalogProductPages.length);
  const [manufacturer, setManufacturer] = useState("");
  const [availability, setAvailability] = useState("");
  const [search, setSearch] = useState("");
  const [apiProducts, setApiProducts] = useState<CatalogCardProduct[]>([]);
  const [apiManufacturers, setApiManufacturers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  if (!Number.isInteger(currentPage) || currentPage < 1 || currentPage > totalPages) {
    return <Navigate to="/catalog" replace />;
  }

  const allProducts = useMemo(() => catalogProductPages.flat(), []);
  const fallbackManufacturerOptions = useMemo(
    () => Array.from(new Set(allProducts.map((product) => product.brand))).sort(),
    [allProducts]
  );
  const availabilityOptions = useMemo(
    () => Array.from(new Set(allProducts.map((product) => product.status))),
    [allProducts]
  );

  useEffect(() => {
    let isMounted = true;

    getManufacturers()
      .then((items) => {
        if (!isMounted) return;
        setApiManufacturers(items.map((item) => item.name).sort());
      })
      .catch(() => {
        if (!isMounted) return;
        setApiManufacturers([]);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    setApiProducts([]);
    setLoading(true);
    setLoadError(null);

    getProducts({
      page: currentPage,
      per_page: 30,
      manufacturer: manufacturer || undefined,
      search: search.trim() || undefined,
    })
      .then((response) => {
        if (!isMounted) return;
        const mappedProducts = toCatalogProducts(response.product_previews).filter((product) =>
          manufacturer ? product.brand.trim().toLowerCase() === manufacturer.trim().toLowerCase() : true
        );
        setApiProducts(mappedProducts);
        setTotalPages(Math.max(1, Math.ceil(response.total / response.per_page)));
      })
      .catch(() => {
        if (!isMounted) return;
        setApiProducts([]);
        setLoadError("Unable to load live catalog.");
      })
      .finally(() => {
        if (!isMounted) return;
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [currentPage, manufacturer, search]);

  const activeManufacturerOptions = apiManufacturers.length > 0 ? apiManufacturers : fallbackManufacturerOptions;

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return apiProducts.filter((product) => {
      const matchesAvailability = !availability || product.status === availability;
      const matchesSearch =
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term) ||
        product.partNumber.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term);

      return matchesAvailability && matchesSearch;
    });
  }, [apiProducts, availability, search]);

  return (
    <Layout>
      <PageSeo
        title={currentPage === 1 ? "Offers" : `Offers - Page ${currentPage}`}
        description="Browse PLC Automation offers with searchable, filterable automation spare parts across multiple catalog pages."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h3" textAlign="center" sx={{ mb: 1.5 }}>
          Explore Our Comprehensive Parts Catalog
        </Typography>
        <Typography textAlign="center" sx={{ color: "text.secondary", mb: 5, maxWidth: 760, mx: "auto" }}>
          Discover a wide range of industrial automation spare parts, including both brand-new components and
          hard-to-find obsolete units.
        </Typography>

        <Grid container spacing={3.5}>
          <Grid size={{ xs: 12, md: 3 }}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Filters
                </Typography>
                <Stack spacing={2}>
                  <TextField
                    select
                    label="Manufacturer"
                    value={manufacturer}
                    onChange={(event) => {
                      setManufacturer(event.target.value);
                      navigate("/catalog");
                    }}
                    sx={filterFieldSx}
                  >
                    <MenuItem value="">Select a manufacturer</MenuItem>
                    {activeManufacturerOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    select
                    label="Availability"
                    value={availability}
                    onChange={(event) => setAvailability(event.target.value)}
                    sx={filterFieldSx}
                  >
                    <MenuItem value="">Select availability</MenuItem>
                    {availabilityOptions.map((option) => (
                      <MenuItem key={option} value={option}>
                        {option}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    label="Search"
                    placeholder="Search parts"
                    value={search}
                    onChange={(event) => {
                      setSearch(event.target.value);
                      navigate("/catalog");
                    }}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchRoundedIcon sx={{ color: "primary.main", fontSize: 20 }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={filterFieldSx}
                  />
                  <Button
                    variant="text"
                    onClick={() => {
                      setManufacturer("");
                      setAvailability("");
                      setSearch("");
                      navigate("/catalog");
                    }}
                  >
                    Reset filters
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          <Grid size={{ xs: 12, md: 9 }}>
            {loadError ? (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {loadError}
              </Alert>
            ) : null}
            {loading ? (
              <Typography sx={{ color: "text.secondary", mb: 2 }}>Loading products...</Typography>
            ) : null}

            {!loading && filteredProducts.length === 0 ? (
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    No matching products
                  </Typography>
                  <Typography sx={{ color: "text.secondary" }}>
                    Try changing or clearing your filters and search keywords.
                  </Typography>
                </CardContent>
              </Card>
            ) : (
              <Grid container spacing={2.5}>
                {filteredProducts.map((product) => (
                  <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={`${product.partNumber}-${product.name}`}>
                    <Card sx={{ height: "100%" }}>
                      <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                        <Box
                          sx={{
                            height: 120,
                            borderRadius: 1.5,
                            mb: 2,
                            background: "linear-gradient(120deg, #DDE8FA 0%, #F4F8FF 100%)",
                          }}
                        />
                        <Typography variant="h6" sx={{ mb: 0.5 }}>
                          {product.name}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.5 }}>
                          {product.brand}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.8 }}>
                          Part No: {product.partNumber}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "text.secondary", mb: 1.8 }}>
                          {product.description}
                        </Typography>
                        <Chip
                          label={product.status}
                          color={statusColorMap[product.status]}
                          size="small"
                          sx={{ alignSelf: "flex-start", mb: 2 }}
                        />
                        <Box sx={{ mt: "auto" }}>
                          <Button fullWidth variant="outlined">
                            Enquire
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}

            <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" sx={{ mt: 4.5 }}>
              <Button
                component={RouterLink}
                to={currentPage === 1 ? "/catalog" : `/catalog/page/${currentPage - 1}`}
                variant="outlined"
                size="small"
                sx={{ minWidth: 44 }}
                disabled={currentPage === 1}
              >
                &lt;
              </Button>

              {(() => {
                const windowSize = 10;
                const halfWindow = Math.floor(windowSize / 2);
                let startPage = Math.max(1, currentPage - halfWindow);
                let endPage = Math.min(totalPages, startPage + windowSize - 1);

                if (endPage - startPage + 1 < windowSize) {
                  startPage = Math.max(1, endPage - windowSize + 1);
                }

                return Array.from({ length: endPage - startPage + 1 }, (_, index) => {
                  const page = startPage + index;
                  const path = page === 1 ? "/catalog" : `/catalog/page/${page}`;

                  return (
                    <Button
                      key={page}
                      component={RouterLink}
                      to={path}
                      variant={page === currentPage ? "contained" : "outlined"}
                      size="small"
                      sx={{ minWidth: 44 }}
                    >
                      {page}
                    </Button>
                  );
                });
              })()}

              <Button
                component={RouterLink}
                to={currentPage === totalPages ? `/catalog/page/${totalPages}` : `/catalog/page/${currentPage + 1}`}
                variant="outlined"
                size="small"
                sx={{ minWidth: 44 }}
                disabled={currentPage === totalPages}
              >
                &gt;
              </Button>
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
}
