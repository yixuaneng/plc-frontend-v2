import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import type { FeatureItem } from "../data/siteContent";
import logo3 from "../assets/logo3.jpg";
import logo4 from "../assets/logo4.jpg";
import logo6 from "../assets/logo6.jpg";
import home_page_image_4 from "../assets/home_Page/home_page_image_4.jpg";
import home_page_image_5 from "../assets/home_Page/home_page_image_5.jpg";
import home_page_image_6 from "../assets/home_Page/home_page_image_6.jpg";
import home_page_image_7 from "../assets/home_Page/home_page_image_7.jpg";

const features: FeatureItem[] = [
  {
    title: "New Automation Parts Sourcing",
    text: "We source OEM components for automation and control systems with reliable procurement channels.",
  },
  {
    title: "Obsolete & Hard-to-Find Parts",
    text: "Specialized sourcing for discontinued modules and difficult-to-locate inventory.",
  },
  {
    title: "Global Supplier Network",
    text: "International partnerships with trusted suppliers to improve continuity and lead-time performance.",
  },
];

const benefits = [
  "Fast sourcing process for urgent needs.",
  "Access to a verified network of global suppliers.",
  "Responsive support from enquiry to delivery.",
  "Competitive pricing without compromising quality.",
  "Reliable packaging and on-time logistics.",
];

const heroSlides = [
  { name: "Home Page Hero 1", src: "/Home_Page_Hero_Image_1.jpg" },
  { name: "Home Page Hero 2", src: "/Home_Page_Hero_Image_2.jpg" },
  { name: "Home Page Hero 3", src: "/Home_Page_Hero_Image_3.jpg" },
  { name: "Home Page Hero 4", src: home_page_image_4 },
  { name: "Home Page Hero 5", src: home_page_image_5 },
  { name: "Home Page Hero 6", src: home_page_image_6 },
  { name: "Home Page Hero 7", src: home_page_image_7 },
];

const manufacturerSlides = [
  { name: "Mitsubishi Electric", src: logo4 },
  { name: "Partner Network", src: logo6 },
  { name: "Siemens Automation", src: logo3 },
];

export default function Home() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [activeManufacturerSlide, setActiveManufacturerSlide] = useState(0);
  const heroSlideCount = heroSlides.length;
  const manufacturerSlideCount = manufacturerSlides.length;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveHeroSlide((prev) => (prev + 1) % heroSlideCount);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [heroSlideCount]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveManufacturerSlide((prev) => (prev + 1) % manufacturerSlideCount);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [manufacturerSlideCount]);

  const currentHeroSlide = useMemo(() => heroSlides[activeHeroSlide], [activeHeroSlide]);
  const currentManufacturerSlide = useMemo(
    () => manufacturerSlides[activeManufacturerSlide],
    [activeManufacturerSlide]
  );

  return (
    <Layout>
      <PageSeo
        title="Home"
        description="PLC Automation supplies new and obsolete industrial automation spare parts with reliable global sourcing and fast support."
      />
      <Box sx={{ backgroundColor: "info.main", py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid size={{ xs: 12, md: 6 }}>
              <Typography variant="h3" sx={{ mb: 2 }}>
                Supplier of New & Obsolete Automation Spare Parts
              </Typography>
              <Typography sx={{ color: "text.secondary", mb: 3.5 }}>
                PLC Automation supports industrial operations with dependable sourcing for new, discontinued,
                and hard-to-find automation components.
              </Typography>
              <Stack direction="row" spacing={2}>
                <Button component={Link} to="/catalog" variant="contained" size="large">
                  View Parts
                </Button>
                <Button component={Link} to="/contact" variant="outlined" size="large">
                  Contact Us
                </Button>
              </Stack>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ overflow: "hidden" }}>
                <Box sx={{ position: "relative", height: { xs: 250, md: 320 } }}>
                  <Box
                    component="img"
                    key={currentHeroSlide.name}
                    src={currentHeroSlide.src}
                    alt={currentHeroSlide.name}
                    sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </Box>
              </Card>
              <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 1.5 }}>
                {heroSlides.map((slide, index) => (
                  <Box
                    key={slide.name}
                    component="button"
                    onClick={() => setActiveHeroSlide(index)}
                    aria-label={`Show ${slide.name}`}
                    sx={{
                      width: activeHeroSlide === index ? 22 : 8,
                      height: 8,
                      borderRadius: 10,
                      border: 0,
                      cursor: "pointer",
                      backgroundColor: activeHeroSlide === index ? "primary.main" : "#C8D4EA",
                      transition: "all 0.25s ease",
                    }}
                  />
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 5 }}>
          What We Do
        </Typography>
        <Grid container spacing={3}>
          {features.map((item) => (
            <Grid size={{ xs: 12, md: 4 }} key={item.title}>
              <Card>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 1.2 }}>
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

      <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: "#FBFCFE" }}>
        <Container maxWidth="md">
          <Typography variant="h4" textAlign="center" sx={{ mb: 3.5 }}>
            Why Choose PLC Automation?
          </Typography>
          <Card>
            <CardContent>
              <Stack spacing={1.2}>
                {benefits.map((item) => (
                  <Typography key={item} variant="body2" sx={{ color: "text.secondary" }}>
                    {`• ${item}`}
                  </Typography>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
        <Typography variant="h4" textAlign="center" sx={{ mb: 5 }}>
          Manufacturers We Partner With
        </Typography>

        <Card sx={{ overflow: "hidden" }}>
          <Box sx={{ position: "relative", height: { xs: 220, md: 360 } }}>
            <Box
              component="img"
              key={currentManufacturerSlide.name}
              src={currentManufacturerSlide.src}
              alt={currentManufacturerSlide.name}
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                backgroundColor: "white",
                display: "block",
              }}
            />
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(10,27,61,0) 40%, rgba(10,27,61,0.65) 100%)",
              }}
            />
            <Typography
              variant="h5"
              sx={{
                position: "absolute",
                left: { xs: 16, md: 24 },
                bottom: { xs: 16, md: 20 },
                color: "white",
                zIndex: 1,
              }}
            >
              {currentManufacturerSlide.name}
            </Typography>
          </Box>
        </Card>

        <Stack direction="row" spacing={1} justifyContent="center" sx={{ mt: 3 }}>
          {manufacturerSlides.map((slide, index) => (
            <Box
              key={slide.name}
              component="button"
              onClick={() => setActiveManufacturerSlide(index)}
              aria-label={`Show ${slide.name}`}
              sx={{
                width: activeManufacturerSlide === index ? 22 : 8,
                height: 8,
                borderRadius: 10,
                border: 0,
                cursor: "pointer",
                backgroundColor: activeManufacturerSlide === index ? "primary.main" : "#C8D4EA",
                transition: "all 0.25s ease",
              }}
            />
          ))}
        </Stack>
      </Container>

      <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: "info.main" }}>
        <Container maxWidth="md" sx={{ textAlign: "center" }}>
          <Typography variant="h4" sx={{ mb: 2 }}>
            Ready to Streamline Your Industrial Sourcing?
          </Typography>
          <Typography sx={{ color: "text.secondary", mb: 3 }}>
            Get a personalized quote for your specific automation spare parts needs.
          </Typography>
          <Button component={Link} to="/contact" size="large" variant="contained">
            Enquire Us
          </Button>
        </Container>
      </Box>
    </Layout>
  );
}

