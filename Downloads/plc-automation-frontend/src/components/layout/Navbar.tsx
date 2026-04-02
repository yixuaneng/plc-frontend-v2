import { useMemo, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Stack,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { NavLink } from "react-router-dom";
import BrandMark from "./BrandMark";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Manufacturers", to: "/manufacturers" },
  { label: "Offers", to: "/catalog" },
  { label: "Blogs", to: "/blog" },
  { label: "FAQ", to: "/faq" },
  { label: "Careers", to: "/careers" },
  { label: "Contact Us", to: "/contact" },
  { label: "Admin", to: "/admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const linkSx = useMemo(
    () => ({
      color: "text.primary",
      fontWeight: 600,
      fontSize: "0.86rem",
      textDecoration: "none",
      px: 0.75,
      py: 0.45,
      borderRadius: 1,
      "&.active": {
        color: "primary.main",
      },
      "&:focus-visible": {
        outline: "2px solid",
        outlineColor: "primary.light",
      },
    }),
    []
  );

  return (
    <AppBar
      position="sticky"
      role="banner"
      sx={{ backgroundColor: "#F0F3F8", color: "text.primary", boxShadow: "0 1px 0 rgba(15, 61, 145, 0.08)" }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 76, justifyContent: "space-between" }}>
          <BrandMark />

          {isMobile ? (
            <Button variant="outlined" onClick={() => setOpen(true)} aria-label="Open navigation menu">
              Menu
            </Button>
          ) : (
            <Stack direction="row" spacing={1.4}>
              {navItems.map((item) => (
                <Box
                  key={item.to}
                  component={NavLink}
                  to={item.to}
                  end={item.to === "/"}
                  sx={linkSx}
                >
                  {item.label}
                </Box>
              ))}
            </Stack>
          )}
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 260, p: 2 }} role="navigation" aria-label="Mobile navigation">
          <List>
            {navItems.map((item) => (
              <ListItemButton
                key={item.to}
                component={NavLink}
                to={item.to}
                onClick={() => setOpen(false)}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
}
