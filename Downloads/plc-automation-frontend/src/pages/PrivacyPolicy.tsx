import { Box, Container, Typography } from "@mui/material";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { privacySections } from "../data/siteContent";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <PageSeo
        title="Privacy Policy"
        description="Review how PLC Automation collects, uses, and protects personal and business information on this website."
      />
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h3" sx={{ mb: 3 }}>
          Privacy Policy
        </Typography>
        {privacySections.map((section) => (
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

