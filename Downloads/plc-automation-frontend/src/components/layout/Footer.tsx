import { Box, Container, Divider, Grid, Link, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import BrandMark from "./BrandMark";

const quickLinks = [
  { label: "About Us", to: "/about" },
  { label: "Manufacturers", to: "/manufacturers" },
  { label: "Offers", to: "/catalog" },
  { label: "Contact Us", to: "/contact" },
  { label: "Admin", to: "/admin" },
];

const resources = [
  { label: "Blogs", to: "/blog" },
  { label: "FAQ", to: "/faq" },
  { label: "Careers", to: "/careers" },
];

const legal = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms & Conditions", to: "/terms" },
  { label: "Disclaimer", to: "/disclaimer" },
];

const linkSx = {
  display: "block",
  color: "text.secondary",
  textDecoration: "none",
  mb: 1,
  "&:hover": { color: "primary.main" },
};

export default function Footer() {
  return (
    <Box component="footer" sx={{ backgroundColor: "#F0F3F8", mt: 8, py: 5 }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <BrandMark compact />
            <Typography variant="body2" sx={{ color: "text.secondary", mt: 1.5, maxWidth: 320 }}>
              Facilitating industrial sourcing of new and obsolete automation spare parts.
            </Typography>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700 }}>
              Quick Links
            </Typography>
            {quickLinks.map((item) => (
              <Link key={item.to} component={RouterLink} to={item.to} sx={linkSx}>
                {item.label}
              </Link>
            ))}
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700 }}>
              Resources
            </Typography>
            {resources.map((item) => (
              <Link key={item.to} component={RouterLink} to={item.to} sx={linkSx}>
                {item.label}
              </Link>
            ))}
          </Grid>
          <Grid size={{ xs: 12, md: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1.5, fontWeight: 700 }}>
              Legal
            </Typography>
            {legal.map((item) => (
              <Link key={item.to} component={RouterLink} to={item.to} sx={linkSx}>
                {item.label}
              </Link>
            ))}
          </Grid>
        </Grid>

        <Stack spacing={2} sx={{ mt: 4 }}>
          <Divider />
          <Typography variant="body2" sx={{ textAlign: "center", color: "text.secondary" }}>
            {`(c) ${new Date().getFullYear()} PLC Automation. All rights reserved.`}
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
