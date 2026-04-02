import { ApprovalOutlined, Inventory2Outlined, ReceiptLongOutlined, RequestQuoteOutlined } from "@mui/icons-material";
import { Alert, Box, Card, CardContent, CircularProgress, Grid, List, ListItem, ListItemText, Stack, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { adminGetApprovals, adminGetQuotes, type Approval, type QuoteAdminEntity } from "../../api";
import { useAdminAuth } from "../../auth/AdminAuthContext";

const statDefinitions = [
  { label: "Quotes", icon: RequestQuoteOutlined },
  { label: "Approvals", icon: ApprovalOutlined },
  { label: "Pending approvals", icon: ReceiptLongOutlined },
  { label: "Quoted line items", icon: Inventory2Outlined },
];

export default function AdminDashboard() {
  const { authMode, currentUser, runAuthorized } = useAdminAuth();
  const [quotes, setQuotes] = useState<QuoteAdminEntity[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);
  const [quoteTotal, setQuoteTotal] = useState(0);
  const [approvalTotal, setApprovalTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authMode === "demo") {
      setLoading(false);
      setError(null);
      return;
    }

    let active = true;

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const [quotesResponse, approvalsResponse] = await Promise.all([
          runAuthorized((token) => adminGetQuotes({ page: 1, per_page: 5 }, { token })),
          runAuthorized((token) => adminGetApprovals({ page: 1, per_page: 5 }, { token })),
        ]);

        if (!active) {
          return;
        }

        setQuotes(quotesResponse.quotes);
        setApprovals(approvalsResponse.approvals);
        setQuoteTotal(quotesResponse.total);
        setApprovalTotal(approvalsResponse.total);
      } catch (loadError) {
        if (!active) {
          return;
        }

        setError(loadError instanceof Error ? loadError.message : "Failed to load admin dashboard data.");
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    void load();

    return () => {
      active = false;
    };
  }, [authMode, runAuthorized]);

  const pendingApprovals = approvals.filter((item) => !item.is_approved).length;
  const quotedLineItems = quotes.reduce((total, quote) => total + quote.product_previews_with_quantity.length, 0);
  const statValues = [quoteTotal, approvalTotal, pendingApprovals, quotedLineItems];

  return (
    <Stack spacing={3.5}>
      <Box>
        <Typography variant="h3" sx={{ mb: 1 }}>Admin Dashboard</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          Live summary from the authenticated admin endpoints for quotes and approvals.
        </Typography>
      </Box>

      {authMode === "demo" ? (
        <Alert severity="info">
          Demo session active for <strong>{currentUser?.username ?? "local user"}</strong>. Backend dashboard data is unavailable in demo mode, so this page verifies local login and access flow only.
        </Alert>
      ) : null}

      {error ? <Alert severity="error">{error}</Alert> : null}

      {authMode === "demo" ? (
        <Card>
          <CardContent>
            <Typography variant="h5" sx={{ mb: 1.5 }}>Demo Access Summary</Typography>
            <Typography sx={{ color: "text.secondary" }}>
              This account was created locally through the User Access page. Once backend user management endpoints exist, this dashboard can switch from local permissions to real role claims returned by JWT.
            </Typography>
          </CardContent>
        </Card>
      ) : loading ? (
        <Stack alignItems="center" sx={{ py: 8 }}>
          <CircularProgress />
        </Stack>
      ) : (
        <>
          <Grid container spacing={2.5}>
            {statDefinitions.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Grid size={{ xs: 12, sm: 6, xl: 3 }} key={stat.label}>
                  <Card>
                    <CardContent>
                      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.5 }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", color: "text.secondary" }}>
                          {stat.label}
                        </Typography>
                        <Box sx={{ width: 42, height: 42, borderRadius: 2, backgroundColor: "#EAF2FF", display: "grid", placeItems: "center", color: "primary.main" }}>
                          <Icon />
                        </Box>
                      </Stack>
                      <Typography variant="h3">{statValues[index]}</Typography>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>

          <Grid container spacing={2.5}>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Card>
                <CardContent>
                  <Typography variant="h5" sx={{ mb: 2 }}>Latest Quotes</Typography>
                  {quotes.length === 0 ? (
                    <Typography sx={{ color: "text.secondary" }}>No quotes returned by the backend yet.</Typography>
                  ) : (
                    <List disablePadding>
                      {quotes.map((quote) => (
                        <ListItem key={quote.id} disableGutters sx={{ py: 1.2, borderBottom: "1px solid #EEF2F7" }}>
                          <ListItemText
                            primary={`${quote.name} · ${quote.company_name}`}
                            secondary={`Email: ${quote.email} | Paid: ${quote.is_paid ? "Yes" : "No"} | Amount: ${quote.total_amount}`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Card>
                <CardContent>
                  <Typography variant="h5" sx={{ mb: 2 }}>Latest Approvals</Typography>
                  {approvals.length === 0 ? (
                    <Typography sx={{ color: "text.secondary" }}>No approvals returned by the backend yet.</Typography>
                  ) : (
                    <List disablePadding>
                      {approvals.map((approval) => (
                        <ListItem key={approval.id} disableGutters sx={{ py: 1.2, borderBottom: "1px solid #EEF2F7" }}>
                          <ListItemText
                            primary={`${approval.type} · ${approval.requester}`}
                            secondary={`Approved: ${approval.is_approved ? "Yes" : "No"} | Request date: ${approval.request_date}`}
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </>
      )}
    </Stack>
  );
}
