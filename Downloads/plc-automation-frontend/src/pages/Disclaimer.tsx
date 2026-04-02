import { Box, Container, Link, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { disclaimerSections } from "../data/siteContent";

export default function Disclaimer() {
  return (
    <Layout>
      <PageSeo
        title="Disclaimer"
        description="Review the PLC Automation disclaimer regarding sourcing information, availability, and third-party content."
      />
      <Container maxWidth="md" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h3" sx={{ mb: 3 }}>
          Disclaimer
        </Typography>
        {disclaimerSections.map((section) => (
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
        <Typography sx={{ color: "text.secondary" }}>
          For more information, review our <Link component={RouterLink} to="/privacy-policy">Privacy Policy</Link>{" "}
          and <Link component={RouterLink} to="/terms">Terms & Conditions</Link>.
        </Typography>
      </Container>
    </Layout>
  );
}

