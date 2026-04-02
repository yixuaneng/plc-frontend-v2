import { ArticleOutlined, BuildOutlined, MailOutline, SettingsOutlined } from "@mui/icons-material";
import { Box, Card, CardContent, Stack, Typography } from "@mui/material";

const items = [
  { title: "Import Logs", copy: "This area will call GET /api/admin/admin_logs once a real token is available.", icon: ArticleOutlined },
  { title: "Approvals", copy: "Attach approval queues and actions to /api/admin/approvals from the same admin shell.", icon: BuildOutlined },
  { title: "Newsletter", copy: "Broadcast newsletter content can be slotted here using the multipart endpoint.", icon: MailOutline },
  { title: "System Config", copy: "Country, manufacturer, category, FAQ, contact, blog, and jobs forms can reuse this layout.", icon: SettingsOutlined },
];

export default function AdminPlaceholderPage() {
  return (
    <Stack spacing={3}>
      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>Admin Module Placeholder</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          This mock page keeps navigation functional while the remaining endpoints are wired later.
        </Typography>
      </Box>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, 1fr)" }, gap: 2.5 }}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title}>
              <CardContent>
                <Stack direction="row" spacing={1.5} sx={{ mb: 1.5 }} alignItems="center">
                  <Box sx={{ width: 38, height: 38, borderRadius: 2, backgroundColor: "#EAF2FF", color: "primary.main", display: "grid", placeItems: "center" }}>
                    <Icon />
                  </Box>
                  <Typography variant="h5">{item.title}</Typography>
                </Stack>
                <Typography sx={{ color: "text.secondary" }}>{item.copy}</Typography>
              </CardContent>
            </Card>
          );
        })}
      </Box>
    </Stack>
  );
}
