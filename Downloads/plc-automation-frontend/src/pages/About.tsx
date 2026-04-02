import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import neeranPhoto from "../assets/about-us/neeran.jpeg";
import samPhoto from "../assets/about-us/sam.jpeg";

const process = [
  {
    title: "Source Parts",
    text: "Leverage global supplier networks to source both new and obsolete automation spare parts.",
  },
  {
    title: "Verify Quality",
    text: "Authenticity checks and quality verification aligned to industrial standards.",
  },
  {
    title: "Deliver Globally",
    text: "Coordinated logistics for secure and timely deliveries worldwide.",
  },
];

const team = [
  { name: "Krish", photo: null },
  { name: "Neeran", photo: neeranPhoto },
  { name: "Jerry", photo: null },
  { name: "Sam", photo: samPhoto },
];

const values = [
  { title: "Reliability", text: "Consistent sourcing performance and dependable support." },
  { title: "Efficiency", text: "Streamlined processes for quick quotation and delivery." },
  { title: "Integrity", text: "Transparent communication and responsible procurement practices." },
  { title: "Innovation", text: "Continuous improvement in tools and supply chain strategy." },
];

export default function About() {
  return (
    <Layout>
      <PageSeo
        title="About Us"
        description="Learn about PLC Automation, our sourcing process, and the team behind dependable industrial automation parts procurement."
      />
      <Box sx={{ py: { xs: 7, md: 9 } }}>
        <Container maxWidth="md">
          <Typography variant="h3" textAlign="center" sx={{ mb: 2 }}>
            About PLC Automation
          </Typography>
          <Typography sx={{ color: "text.secondary", textAlign: "center" }}>
            PLC Automation is a global supplier of industrial automation spare parts, specializing in accurate,
            efficient sourcing of both new and obsolete components for manufacturing and process industries.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 8 } }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 4 }}>
          Our Process: How We Empower Your Operations
        </Typography>
        <Grid container spacing={3}>
          {process.map((item) => (
            <Grid size={{ xs: 12, md: 4 }} key={item.title}>
              <Card>
                <CardContent>
                  <Box sx={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: "info.dark", mb: 1.5 }} />
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {item.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ backgroundColor: "#FBFCFE", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="lg">
          <Typography variant="h4" textAlign="center" sx={{ mb: 4 }}>
            Meet Our Dedicated Team
          </Typography>
          <Grid container spacing={2.5}>
            {team.map((member) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={member.name}>
                <Card>
                  <CardContent sx={{ textAlign: "center" }}>
                    {member.photo ? (
                      <Box
                        component="img"
                        src={member.photo}
                        alt={member.name}
                        sx={{
                          width: 84,
                          height: 84,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid",
                          borderColor: "primary.light",
                          mx: "auto",
                          mb: 1.5,
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          width: 84,
                          height: 84,
                          borderRadius: "50%",
                          backgroundColor: "#DCEAFF",
                          mx: "auto",
                          mb: 1.5,
                        }}
                      />
                    )}
                    <Typography variant="subtitle1">{member.name}</Typography>
                    <Typography variant="caption" sx={{ color: "text.secondary" }}>
                      Operations Team
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 4 }}>
          Core Values Guiding Our Service
        </Typography>
        <Grid container spacing={2.5}>
          {values.map((item) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
              <Card sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary" }}>
                    {item.text}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Layout>
  );
}
