import { Box, Container, Typography } from "@mui/material";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { termsSections } from "../data/siteContent";

export default function Terms() {
  return (
    <Layout>
      <PageSeo
        title="Terms and Conditions"
        description="Read the terms and conditions governing access to and use of PLC Automation website and services."
      />
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h3" sx={{ mb: 3 }}>
          Terms & Conditions
        </Typography>
        {termsSections.map((section) => (
          <Box key={section.heading} sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 1.2 }}>
              {section.heading}
            </Typography>
            {section.body.map((line) => (
              <Typography key={line} sx={{ color: "text.secondary", mb: 0.8 }}>
                {line}
              </Typography>
            ))}
          </Box>
        ))}
      </Container>
    </Layout>
  );
}

