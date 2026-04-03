import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Link,
  Typography,
} from "@mui/material";
import { getBlogs, type BlogPreview } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { blogPosts } from "../data/siteContent";

type BlogCard = {
  title: string;
  excerpt: string;
  meta: string;
};

function toBlogCards(posts: BlogPreview[]): BlogCard[] {
  return posts.map((post) => ({
    title: post.title,
    excerpt: `By ${post.published_by} | Updated: ${post.updated_at}`,
    meta: post.created_at,
  }));
}

export default function Blog() {
  const [posts, setPosts] = useState<BlogCard[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

      getBlogs({ search: "", categories: [] }, { page: 1, per_page: 100 })
      .then((response) => {
        if (!isMounted) {
          return;
        }
        setPosts(toBlogCards(response.blog_previews));
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setLoadError("Unable to load live blogs. Showing local sample posts.");
        setPosts(null);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const displayPosts = posts ?? blogPosts;

  return (
    <Layout>
      <PageSeo
        title="Blog"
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

        {loadError ? (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {loadError}
          </Alert>
        ) : null}

        <Grid container spacing={3}>
          {displayPosts.map((post) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={`${post.title}-${post.meta}`}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  <Box
                    sx={{
                      height: 150,
                      borderRadius: 1.5,
                      mb: 2,
                      background: "linear-gradient(120deg, #D8E6FF 0%, #EFF4FF 100%)",
                    }}
                  />
                  <Typography variant="h6" sx={{ mb: 1.2 }}>
                    {post.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                    {post.excerpt}
                  </Typography>
                  <Typography variant="caption" sx={{ color: "text.secondary", mb: 2 }}>
                    {post.meta}
                  </Typography>
                  <Link href="#" underline="hover" sx={{ mt: "auto", fontWeight: 600 }}>
                    Read More
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Layout>
  );
}

