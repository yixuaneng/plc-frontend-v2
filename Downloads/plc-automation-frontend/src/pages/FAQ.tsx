import { useEffect, useMemo, useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Container,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { getFaqs, type Faq } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";
import { faqByCategory } from "../data/siteContent";

const fallbackCategories = ["Ordering", "Shipping", "Parts Authenticity"];

type FaqGroup = {
  [category: string]: Array<{ question: string; answer: string }>;
};

function groupApiFaqs(faqs: Faq[]): FaqGroup {
  return {
    General: faqs.map((faq) => ({ question: faq.question, answer: faq.answer })),
  };
}

export default function FAQ() {
  const [apiFaqs, setApiFaqs] = useState<Faq[] | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState(fallbackCategories[0]);

  useEffect(() => {
    let isMounted = true;

    getFaqs()
      .then((data) => {
        if (!isMounted) {
          return;
        }
        setApiFaqs(data);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setApiFaqs(null);
        setLoadError("Unable to load live FAQs. Showing local FAQs.");
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const groupedFaqs = useMemo(() => (apiFaqs ? groupApiFaqs(apiFaqs) : faqByCategory), [apiFaqs]);
  const categories = useMemo(() => Object.keys(groupedFaqs), [groupedFaqs]);

  useEffect(() => {
    if (!categories.includes(activeCategory)) {
      setActiveCategory(categories[0] ?? "General");
    }
  }, [activeCategory, categories]);

  const currentFaqs = useMemo(() => groupedFaqs[activeCategory] ?? [], [activeCategory, groupedFaqs]);

  return (
    <Layout>
      <PageSeo
        title="FAQ"
        description="Find answers about ordering, shipping, and part authenticity for PLC Automation products and services."
      />
      <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: "info.main" }}>
        <Container maxWidth="md">
          <Typography variant="h2" textAlign="center" sx={{ mb: 1.5 }}>
            Frequently Asked Questions
          </Typography>
          <Typography textAlign="center" sx={{ color: "text.secondary" }}>
            Find quick answers to common questions about ordering, shipping, and product authenticity.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        {loadError ? (
          <Alert severity="warning" sx={{ mb: 3 }}>
            {loadError}
          </Alert>
        ) : null}

        <Tabs
          value={activeCategory}
          onChange={(_, value) => setActiveCategory(value)}
          sx={{ mb: 3, ".MuiTabs-flexContainer": { gap: 1 } }}
          aria-label="FAQ categories"
        >
          {categories.map((category) => (
            <Tab key={category} label={category} value={category} />
          ))}
        </Tabs>

        {currentFaqs.map((faq) => (
          <Accordion key={`${faq.question}-${faq.answer.slice(0, 20)}`}>
            <AccordionSummary expandIcon={<ArrowDropDownIcon />} aria-controls="faq-content" id="faq-header">
              <Typography>{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography sx={{ color: "text.secondary", whiteSpace: "pre-line" }}>{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Container>
    </Layout>
  );
}

