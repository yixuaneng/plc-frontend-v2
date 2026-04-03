import { useEffect, useState } from "react";
import { Alert, Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink, Navigate, useParams } from "react-router-dom";
import { getBlogById, type BlogDetail } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";

function formatDateLabel(prefix: string, value?: string) {
  if (!value) {
    return `${prefix} N/A`;
  }
  return `${prefix} ${value}`;
}

export default function BlogDescription() {
  const { blogId } = useParams();
  const numericBlogId = blogId ? Number(blogId) : NaN;
  const [post, setPost] = useState<BlogDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  if (!Number.isInteger(numericBlogId) || numericBlogId < 1) {
    return <Navigate to="/blog" replace />;
  }

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setLoadError(null);

    getBlogById(numericBlogId)
      .then((response) => {
        if (!isMounted) {
          return;
        }
        setPost(response);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setPost(null);
        setLoadError("Unable to load this blog post.");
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
  }, [numericBlogId]);

  return (
    <Layout>
      <PageSeo
        title={post?.title ?? "Blog Description"}
        description="Read the full PLC Automation blog article."
      />
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Button component={RouterLink} to="/blog" variant="text" sx={{ mb: 3 }}>
          Back to Blogs
        </Button>

        {loadError ? (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {loadError}
          </Alert>
        ) : null}

        {loading ? (
          <Typography sx={{ color: "text.secondary" }}>Loading blog...</Typography>
        ) : null}

        {post ? (
          <Stack spacing={3}>
            <Typography variant="h3">{post.title}</Typography>
            <Box
              component="img"
              src={post.image_url || "https://placehold.co/1200x700/e8eef9/2a3b5f?text=Blog+Image"}
              alt={post.title}
              sx={{
                width: "100%",
                maxHeight: 420,
                objectFit: "cover",
                borderRadius: 2,
                backgroundColor: "#E7EEF9",
              }}
            />
            <Stack spacing={1}>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {formatDateLabel("Created at:", post.created_at)}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {formatDateLabel("Updated at:", post.updated_at)}
              </Typography>
            </Stack>
            <Typography sx={{ whiteSpace: "pre-wrap", lineHeight: 1.8 }}>
              {post.content}
            </Typography>
          </Stack>
        ) : null}
      </Container>
    </Layout>
  );
}
