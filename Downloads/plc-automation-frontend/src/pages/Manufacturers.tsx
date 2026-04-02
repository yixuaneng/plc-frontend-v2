import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { getManufacturers } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { manufacturers } from "../data/siteContent";
import logo3 from "../assets/logo3.jpg";
import logo4 from "../assets/logo4.jpg";

const valueProps = [
  {
    title: "Genuine Sourcing",
    text: "We procure from authenticated channels to protect reliability and compliance.",
  },
  {
    title: "Obsolete Part Expertise",
    text: "Deep market reach for discontinued and hard-to-source industrial components.",
  },
  {
    title: "Fast Turnaround",
    text: "Efficient enquiry handling and quotation support for urgent sourcing requests.",
  },
];

const faqs = [
  "How do you verify the authenticity of manufacturer parts?",
  "Can I request parts from a specific manufacturer not listed?",
  "What is the typical lead time for sourcing rare parts?",
  "Do you offer warranty or support for sourced components?",
];

const manufacturerLogoMap: Record<string, string> = {
  "Siemens Automation": logo3,
  "Mitsubishi Electric": logo4,
  Siemens: logo3,
};

type ManufacturerCard = {
  name: string;
  specialty: string;
};

export default function Manufacturers() {
  const [apiManufacturers, setApiManufacturers] = useState<Array<{ id: number; name: string }> | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    getManufacturers()
      .then((items) => {
        if (!isMounted) {
          return;
        }
        setApiManufacturers(items);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setApiManufacturers(null);
        setLoadError("Unable to load live manufacturers. Showing local partners.");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const displayManufacturers = useMemo<ManufacturerCard[]>(() => {
    if (!apiManufacturers) {
      return manufacturers;
    }
    return apiManufacturers.map((item) => ({
      name: item.name,
      specialty: "Trusted global automation manufacturer partner.",
    }));
  }, [apiManufacturers]);

  return (
    <Layout>
      <PageSeo
        title="Manufacturers"
        description="Explore our global manufacturer partnerships for genuine PLCs, drives, HMIs, and hard-to-source automation components."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Typography variant="h3" textAlign="center" sx={{ mb: 1.5 }}>
          Our Valued Manufacturers
        </Typography>
        <Typography textAlign="center" sx={{ color: "text.secondary", mb: 5, maxWidth: 760, mx: "auto" }}>
          We partner with globally recognized manufacturers to bring a comprehensive selection of industrial
          automation parts.
        </Typography>

        {loadError ? (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {loadError}
          </Alert>
        ) : null}

        <Box sx={{ backgroundColor: "#FBFCFE", p: { xs: 2.5, md: 4 }, borderRadius: 3 }}>
          <Typography variant="h4" textAlign="center" sx={{ mb: 4 }}>
            Featured Manufacturer Partners
          </Typography>
          <Grid container spacing={2.5}>
            {displayManufacturers.map((manufacturer) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={manufacturer.name}>
                <Card sx={{ height: "100%" }}>
                  <CardContent sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
                    {manufacturerLogoMap[manufacturer.name] ? (
                      <Box
                        component="img"
                        src={manufacturerLogoMap[manufacturer.name]}
                        alt={manufacturer.name}
                        sx={{
                          width: 120,
                          height: 60,
                          objectFit: "contain",
                          borderRadius: 1.5,
                          backgroundColor: "white",
                          border: "1px solid",
                          borderColor: "#E5EEFF",
                          p: 1,
                          mb: 2,
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          width: 54,
                          height: 54,
                          borderRadius: 1.5,
                          backgroundColor: "#E5EEFF",
                          mb: 2,
                        }}
                      />
                    )}
                    <Typography variant="h6" sx={{ mb: 1 }}>
                      {manufacturer.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: "text.secondary", mb: 2 }}>
                      {manufacturer.specialty}
                    </Typography>
                    <Button variant="text" sx={{ mt: "auto", alignSelf: "flex-start", px: 0 }}>
                      View Parts
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Typography variant="h4" textAlign="center" sx={{ mt: 7, mb: 3.5 }}>
          Why Choose Us for Manufacturer Parts?
        </Typography>
        <Grid container spacing={2.5}>
          {valueProps.map((item) => (
            <Grid size={{ xs: 12, md: 4 }} key={item.title}>
              <Card>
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

        <Box sx={{ backgroundColor: "#FBFCFE", p: { xs: 2.5, md: 4 }, borderRadius: 3, mt: 7 }}>
          <Typography variant="h4" textAlign="center" sx={{ mb: 3.5 }}>
            Manufacturer FAQs
          </Typography>
          {faqs.map((question) => (
            <Accordion key={question}>
              <AccordionSummary expandIcon={<ArrowDropDownIcon />} aria-controls="manufacturer-faq-content" id="manufacturer-faq-header">
                <Typography>{question}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ color: "text.secondary" }}>
                  Our sourcing team can share details specific to your enquiry, brand requirements, and project timeline.
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Layout>
  );
}

