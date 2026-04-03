import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { getBlogs, getCategories, type BlogPreview, type Category } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";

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

function formatDateLabel(prefix: string, value?: string) {
  if (!value) {
    return `${prefix} N/A`;
  }
  return `${prefix} ${value}`;
}

function getCategoryNames(categories: Category[]) {
  return categories.map((category) => category.name);
}

export default function Blog() {
  const navigate = useNavigate();
  const { pageNo } = useParams();
  const [searchParams] = useSearchParams();
  const currentPage = pageNo ? Number(pageNo) : 1;
  const selectedCategory = searchParams.get("category") ?? "";
  const [categories, setCategories] = useState<string[]>([]);
  const [posts, setPosts] = useState<BlogPreview[]>([]);
  const [totalPages, setTotalPages] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  if (!Number.isInteger(currentPage) || currentPage < 1 || (totalPages !== null && currentPage > totalPages)) {
    return <Navigate to="/blog" replace />;
  }

  useEffect(() => {
    let isMounted = true;

    getCategories()
      .then((items) => {
        if (!isMounted) {
          return;
        }
        setCategories(items.map((item) => item.name).sort());
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setCategories([]);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setLoadError(null);

    getBlogs(
      {
        search: "",
        categories: selectedCategory ? [selectedCategory] : [],
      },
      { page: currentPage, per_page: 10 }
    )
      .then((response) => {
        if (!isMounted) {
          return;
        }
        setPosts(response.blog_previews);
        setTotalPages(Math.max(1, Math.ceil(response.total / response.per_page)));
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setPosts([]);
        setTotalPages(null);
        setLoadError("Unable to load live blogs.");
      })
      .finally(() => {
        if (!isMounted) {
          return;
        }
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [currentPage, selectedCategory]);

  const visiblePosts = useMemo(() => posts, [posts]);
  const categoryQuery = selectedCategory ? `?category=${encodeURIComponent(selectedCategory)}` : "";
  const toPagePath = (page: number) => `${page === 1 ? "/blog" : `/blog/page/${page}`}${categoryQuery}`;

  return (
    <Layout>
      <PageSeo
        title={currentPage === 1 ? "Blog" : `Blog - Page ${currentPage}`}
        description="Read PLC Automation insights on industrial sourcing, automation trends, and spare parts supply-chain best practices."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h3" textAlign="center" sx={{ mb: 1.2 }}>
          Our Latest Insights & News
        </Typography>
        <Typography textAlign="center" sx={{ color: "text.secondary", mb: 5, maxWidth: 780, mx: "auto" }}>
          Stay informed with expert articles and updates in industrial automation, supply chain optimization,
          and critical spare parts sourcing.
        </Typography>

        <Box sx={{ maxWidth: 320, mb: 4 }}>
          <TextField
            fullWidth
            select
            label="Blog Category"
            value={selectedCategory}
            onChange={(event) => {
              const nextCategory = event.target.value;
              const nextQuery = nextCategory ? `?category=${encodeURIComponent(nextCategory)}` : "";
              navigate(`/blog${nextQuery}`);
            }}
            sx={filterFieldSx}
          >
            <MenuItem value="">All categories</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {loadError ? (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {loadError}
          </Alert>
        ) : null}

        {loading ? (
          <Typography sx={{ color: "text.secondary", mb: 3 }}>Loading blogs...</Typography>
        ) : null}

        {!loading && visiblePosts.length === 0 ? (
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 1 }}>
                No blogs found
              </Typography>
              <Typography sx={{ color: "text.secondary" }}>
                Try another category or check back later for more updates.
              </Typography>
            </CardContent>
          </Card>
        ) : (
          <Grid container spacing={3}>
            {visiblePosts.map((post) => (
              <Grid size={{ xs: 12, md: 6, lg: 4 }} key={post.id ?? `${post.title}-${post.created_at}`}>
                <Card sx={{ height: "100%" }}>
                  <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                    <Box
                      component="img"
                      src={post.image_url || "https://placehold.co/800x500/e8eef9/2a3b5f?text=Blog+Image"}
                      alt={post.title}
                      sx={{
                        height: 200,
                        width: "100%",
                        objectFit: "cover",
                        borderRadius: 1.5,
                        mb: 2,
                        backgroundColor: "#E7EEF9",
                      }}
                    />
                    <Typography variant="h6" sx={{ mb: 1.2 }}>
                      {post.title}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
                      {getCategoryNames(post.categories).map((category) => (
                        <Chip key={`${post.id}-${category}`} label={category} size="small" variant="outlined" />
                      ))}
                    </Stack>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 0.8 }}>
                      {formatDateLabel("Created at:", post.created_at)}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                      {formatDateLabel("Updated at:", post.updated_at)}
                    </Typography>
                    <Button
                      component={RouterLink}
                      to={`/blog/description/${post.id}`}
                      variant="outlined"
                      sx={{ mt: "auto", alignSelf: "flex-start" }}
                    >
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {!loading && totalPages !== null && totalPages > 1 ? (
          <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" sx={{ mt: 4.5, flexWrap: "wrap" }}>
            <Button
              component={RouterLink}
              to={toPagePath(Math.max(1, currentPage - 1))}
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

                return (
                  <Button
                    key={page}
                    component={RouterLink}
                    to={toPagePath(page)}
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
              to={toPagePath(Math.min(totalPages, currentPage + 1))}
              variant="outlined"
              size="small"
              sx={{ minWidth: 44 }}
              disabled={currentPage === totalPages}
            >
              &gt;
            </Button>
          </Stack>
        ) : null}
      </Container>
    </Layout>
  );
}
