import {
  ArrowOutwardOutlined,
  AttachFileOutlined,
  CampaignOutlined,
  CheckCircleOutlineOutlined,
  ComputerOutlined,
  EmailOutlined,
  EngineeringOutlined,
  SchoolOutlined,
  TrendingUpOutlined,
  WorkOutlineOutlined,
} from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo, useState, type FormEvent, type ReactElement } from "react";
import { submitCareerApplication } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { jobOpenings, type JobOpening } from "../data/siteContent";

const emailTarget = "plcautotest@gmail.com";

const roleHighlights = [
  {
    label: "Open Roles",
    value: String(jobOpenings.length),
    icon: <WorkOutlineOutlined fontSize="small" />,
  },
  {
    label: "Full-time Roles",
    value: String(jobOpenings.filter((job) => job.employmentType === "Full-time").length),
    icon: <EngineeringOutlined fontSize="small" />,
  },
  {
    label: "Internships",
    value: String(jobOpenings.filter((job) => job.employmentType === "Internship").length),
    icon: <SchoolOutlined fontSize="small" />,
  },
];

const teamIcons: Record<string, ReactElement> = {
  Sales: <TrendingUpOutlined />,
  Marketing: <CampaignOutlined />,
  "Information Technology": <ComputerOutlined />,
  "Business Development": <WorkOutlineOutlined />,
};

function groupJobsByType(items: JobOpening[]) {
  return {
    fullTime: items.filter((job) => job.employmentType === "Full-time"),
    internships: items.filter((job) => job.employmentType === "Internship"),
  };
}

function JobSection({
  title,
  subtitle,
  jobs,
}: {
  title: string;
  subtitle: string;
  jobs: JobOpening[];
}) {
  return (
    <Box sx={{ mb: { xs: 5, md: 7 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ mb: 1 }}>
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary", maxWidth: 720 }}>
          {subtitle}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {jobs.map((job) => (
          <Grid size={{ xs: 12, lg: 6 }} key={job.title}>
            <Card
              sx={{
                height: "100%",
                background:
                  "linear-gradient(180deg, rgba(244,248,255,0.95) 0%, rgba(255,255,255,1) 42%)",
              }}
            >
              <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      display: "grid",
                      placeItems: "center",
                      backgroundColor: "info.dark",
                      color: "primary.main",
                      flexShrink: 0,
                    }}
                  >
                    {teamIcons[job.team] ?? <WorkOutlineOutlined />}
                  </Box>
                  <Box>
                    <Typography variant="h5">{job.title}</Typography>
                    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap" sx={{ mt: 0.8 }}>
                      <Chip label={job.team} size="small" />
                      <Chip label={job.employmentType} size="small" variant="outlined" />
                    </Stack>
                  </Box>
                </Stack>

                <Typography sx={{ color: "text.secondary", mb: 2.5 }}>{job.overview}</Typography>

                <Box sx={{ mb: 2.5 }}>
                  <Typography variant="subtitle1" sx={{ mb: 1.2 }}>
                    Key Responsibilities
                  </Typography>
                  <Stack spacing={1.1}>
                    {job.responsibilities.map((item) => (
                      <Stack direction="row" spacing={1} key={item} alignItems="flex-start">
                        <CheckCircleOutlineOutlined sx={{ color: "primary.main", fontSize: 18, mt: 0.3 }} />
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>

                <Box>
                  <Typography variant="subtitle1" sx={{ mb: 1.2 }}>
                    Requirements
                  </Typography>
                  <Stack spacing={1.1}>
                    {job.requirements.map((item) => (
                      <Stack direction="row" spacing={1} key={item} alignItems="flex-start">
                        <CheckCircleOutlineOutlined sx={{ color: "primary.light", fontSize: 18, mt: 0.3 }} />
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default function Careers() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [roleInterest, setRoleInterest] = useState("");
  const [message, setMessage] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  });

  const groupedJobs = useMemo(() => groupJobsByType(jobOpenings), []);
  const emailError = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isFormInvalid = !name.trim() || !email.trim() || !roleInterest.trim() || emailError;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isFormInvalid) {
      setSnackbar({ open: true, message: "Please complete the required fields with a valid email.", severity: "error" });
      return;
    }

    try {
      setSubmitting(true);
      const response = await submitCareerApplication(
        {
          name: name.trim(),
          email: email.trim(),
          role_interest: roleInterest.trim(),
          message: message.trim() || "I would like to submit my CV for future opportunities.",
        },
        cvFile ?? undefined
      );

      setSnackbar({
        open: true,
        message: response.message || `Your application has been sent directly to ${emailTarget}.`,
        severity: "success",
      });
      setName("");
      setEmail("");
      setRoleInterest("");
      setMessage("");
      setCvFile(null);
    } catch {
      setSnackbar({
        open: true,
        message: "We could not submit your application right now. Please try again shortly.",
        severity: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <PageSeo
        title="Careers"
        description="Explore full-time and internship opportunities at PLC Automation and submit your CV for current or future openings."
      />

      <Box
        sx={{
          py: { xs: 7, md: 9 },
          background: "linear-gradient(180deg, #EAF2FF 0%, #F5F7FB 100%)",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 7 }}>
              <Chip label="Open Positions" color="primary" sx={{ mb: 2 }} />
              <Typography variant="h3" sx={{ mb: 1.5 }}>
                Build your career in industrial automation with PLC Automation.
              </Typography>
              <Typography sx={{ color: "text.secondary", maxWidth: 760, mb: 3 }}>
                Explore customer-facing full-time roles and hands-on internships designed for people who want to
                grow with a practical, fast-moving automation team.
              </Typography>
              <Stack direction="row" spacing={1.2} useFlexGap flexWrap="wrap">
                {roleHighlights.map((item) => (
                  <Card key={item.label} sx={{ minWidth: 150, flex: "1 1 150px" }}>
                    <CardContent sx={{ py: 2 }}>
                      <Stack direction="row" spacing={1.2} alignItems="center" sx={{ mb: 0.8 }}>
                        <Box sx={{ color: "primary.main", display: "grid", placeItems: "center" }}>{item.icon}</Box>
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          {item.label}
                        </Typography>
                      </Stack>
                      <Typography variant="h4">{item.value}</Typography>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 5 }}>
              <Card
                sx={{
                  background: "linear-gradient(180deg, rgba(15,61,145,1) 0%, rgba(10,45,110,1) 100%)",
                  color: "primary.contrastText",
                }}
              >
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography variant="h5" sx={{ mb: 1.2 }}>
                    What you can expect
                  </Typography>
                  <Stack spacing={1.4}>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.82)" }}>
                      Customer-facing roles with real industrial problem solving.
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.82)" }}>
                      Exposure to PLC systems, automation products, and client projects.
                    </Typography>
                    <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.82)" }}>
                      A practical environment for both experienced hires and early-career talent.
                    </Typography>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <JobSection
          title="Full-Time Opportunities"
          subtitle="Customer-facing sales roles for candidates who can bridge technical automation knowledge with commercial execution."
          jobs={groupedJobs.fullTime}
        />
        <JobSection
          title="Internship Opportunities"
          subtitle="Internship tracks built for students who want real exposure to marketing, IT operations, and business development in the automation space."
          jobs={groupedJobs.internships}
        />
      </Container>

      <Box sx={{ backgroundColor: "#FBFCFE", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} alignItems="stretch">
            <Grid size={{ xs: 12, md: 5 }}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Chip label="Future Opportunities" variant="outlined" sx={{ mb: 2 }} />
                  <Typography variant="h4" sx={{ mb: 1.4 }}>
                    Don&apos;t See a Suitable Role?
                  </Typography>
                  <Typography sx={{ color: "text.secondary", mb: 2 }}>
                    If you&apos;re interested in joining PLC Automation Group but don&apos;t see a position that matches your
                    profile, we&apos;d still love to hear from you.
                  </Typography>
                  <Typography sx={{ color: "text.secondary", mb: 2 }}>
                    You are welcome to submit your CV for future opportunities, and our team will reach out if a
                    suitable role becomes available.
                  </Typography>
                  <Alert icon={<EmailOutlined fontSize="inherit" />} severity="info" sx={{ alignItems: "center" }}>
                    All applications will be sent directly to {emailTarget} for review by our team.
                  </Alert>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={{ xs: 12, md: 7 }}>
              <Card sx={{ height: "100%" }}>
                <CardContent sx={{ p: { xs: 2.5, md: 3 } }}>
                  <Typography variant="h5" sx={{ mb: 0.8 }}>
                    Submit Your CV
                  </Typography>
                  <Typography sx={{ color: "text.secondary", mb: 2.5 }}>
                    Fill in your details below and we&apos;ll send your application directly to our team.
                  </Typography>

                  <Box component="form" noValidate onSubmit={handleSubmit}>
                    <Stack spacing={2}>
                      <TextField label="Full Name" value={name} onChange={(event) => setName(event.target.value)} required />
                      <TextField
                        label="Email Address"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        error={emailError}
                        helperText={emailError ? "Enter a valid email address." : " "}
                        required
                      />
                      <TextField
                        label="Role of Interest"
                        placeholder="For example: Future Sales Roles or Internship Opportunities"
                        value={roleInterest}
                        onChange={(event) => setRoleInterest(event.target.value)}
                        required
                      />
                      <TextField
                        label="Short Message"
                        multiline
                        minRows={4}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                      />
                      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ xs: "stretch", sm: "center" }}>
                        <Button component="label" variant="outlined" startIcon={<AttachFileOutlined />}>
                          {cvFile ? "Change CV" : "Choose CV"}
                          <input
                            hidden
                            type="file"
                            accept=".pdf,.doc,.docx"
                            onChange={(event) => setCvFile(event.target.files?.[0] ?? null)}
                          />
                        </Button>
                        <Typography variant="body2" sx={{ color: "text.secondary" }}>
                          {cvFile ? cvFile.name : "Attach your CV before sending the email draft."}
                        </Typography>
                      </Stack>
                      <Button
                        variant="contained"
                        size="large"
                        type="submit"
                        endIcon={<ArrowOutwardOutlined />}
                        disabled={isFormInvalid || submitting}
                      >
                        {submitting ? "Submitting..." : "Submit Application"}
                      </Button>
                    </Stack>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4500}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Layout>
  );
}
