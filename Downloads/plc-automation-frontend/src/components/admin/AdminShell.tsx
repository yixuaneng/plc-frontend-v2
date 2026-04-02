import {
  AddBoxOutlined,
  CloudUploadOutlined,
  DescriptionOutlined,
  HomeOutlined,
  Inventory2Outlined,
  ListAltOutlined,
  ManageAccountsOutlined,
  SettingsOutlined,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Button,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../../auth/AdminAuthContext";
import BrandMark from "../layout/BrandMark";

const navigationSections = [
  {
    label: "General",
    items: [
      { label: "Dashboard", to: "/admin/dashboard", icon: HomeOutlined },
      { label: "Product Inventory", to: "/admin/products", icon: Inventory2Outlined },
      { label: "Add New Item", to: "/admin/products/new", icon: AddBoxOutlined },
      { label: "Import Logs", to: "/admin/import-logs", icon: CloudUploadOutlined },
    ],
  },
  {
    label: "System",
    items: [
      { label: "User Access", to: "/admin/user-access", icon: ManageAccountsOutlined },
      { label: "System Config", to: "/admin/system-config", icon: SettingsOutlined },
      { label: "Documentation", to: "/admin/documentation", icon: DescriptionOutlined },
      { label: "Support Desk", to: "/admin/support", icon: ListAltOutlined },
    ],
  },
];

export default function AdminShell() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAdminAuth();
  const displayName = currentUser?.name ?? "krish";
  const avatarLetter = displayName.charAt(0).toUpperCase() || "K";

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#F4F6FA" }}>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "280px minmax(0, 1fr)" }, minHeight: "100vh" }}>
        <Box
          sx={{
            borderRight: "1px solid #DCE3EF",
            backgroundColor: "#F9FBFE",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box sx={{ px: 3, py: 3.5, borderBottom: "1px solid #DCE3EF" }}>
            <BrandMark compact />
          </Box>

          <Box sx={{ px: 2.5, py: 3, flex: 1 }}>
            {navigationSections.map((section) => (
              <Box key={section.label} sx={{ mb: 4 }}>
                <Typography sx={{ mb: 1.3, px: 1.2, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "text.secondary" }}>
                  {section.label}
                </Typography>
                <List disablePadding sx={{ display: "grid", gap: 0.5 }}>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <ListItemButton
                        key={item.to}
                        component={NavLink}
                        to={item.to}
                        sx={{
                          borderRadius: 2,
                          px: 1.5,
                          py: 1.1,
                          color: "text.secondary",
                          "&.active": {
                            color: "primary.main",
                            backgroundColor: "#EAF2FF",
                            borderRight: "3px solid #2F67CE",
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 34, color: "inherit" }}>
                          <Icon fontSize="small" />
                        </ListItemIcon>
                        <ListItemText primary={item.label} primaryTypographyProps={{ fontWeight: 700, fontSize: 15 }} />
                      </ListItemButton>
                    );
                  })}
                </List>
              </Box>
            ))}
          </Box>

          <Divider />
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ px: 3, py: 2.5 }}>
            <Avatar sx={{ bgcolor: "#1E88E5", width: 42, height: 42 }}>{avatarLetter}</Avatar>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography sx={{ fontWeight: 700, fontSize: 14 }}>{displayName}</Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ px: { xs: 2, md: 4 }, py: 2.5, borderBottom: "1px solid #DCE3EF", backgroundColor: "rgba(255,255,255,0.92)", position: "sticky", top: 0, zIndex: 10, backdropFilter: "blur(8px)" }}>
            <Stack direction={{ xs: "column", lg: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", lg: "center" }}>
              <Stack direction="row" spacing={2.5} useFlexGap flexWrap="wrap">
                {[
                  ["Home", "/"],
                  ["About Us", "/about"],
                  ["Manufacturers", "/manufacturers"],
                  ["Offers", "/catalog"],
                  ["Blogs", "/blog"],
                  ["FAQ", "/faq"],
                  ["Careers", "/careers"],
                  ["Contact Us", "/contact"],
                ].map(([label, to]) => (
                  <Box
                    key={to}
                    component={NavLink}
                    to={to}
                    sx={{ textDecoration: "none", color: "text.primary", fontWeight: 700, "&.active": { color: "primary.main" } }}
                  >
                    {label}
                  </Box>
                ))}
              </Stack>
              <Button
                variant="outlined"
                onClick={() => {
                  logout();
                  navigate("/admin", { replace: true });
                }}
              >
                Sign out
              </Button>
            </Stack>
          </Box>

          <Box sx={{ px: { xs: 2, md: 4 }, py: { xs: 3, md: 4 } }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
