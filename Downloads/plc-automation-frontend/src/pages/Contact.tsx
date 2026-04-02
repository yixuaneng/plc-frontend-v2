import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  FormHelperText,
  Grid,
  Snackbar,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import PhoneInput, { isValidPhoneNumber, parsePhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { getContactInfos, submitEnquiry, type ContactInfo } from "../api";
import Layout from "../components/layout/Layout";
import PageSeo from "../components/seo/PageSeo";

const officeAddress = `10 Ubi Crescent Blk 10, Lobby B
Ubi Techpark #05-31 Singapore
408564`;

const googleMapEmbedSrc =
  "https://www.google.com/maps?q=10%20Ubi%20Crescent%20Blk%2010%2C%20Lobby%20B%20Ubi%20Techpark%20%2305-31%20Singapore%20408564&output=embed";

const fallbackContactCards = [
  { title: "Our Location", value: officeAddress },
  { title: "Call Us", value: "+65 8950 7034" },
  { title: "Email Us", value: "sales@plcautomat.com" },
];

export default function Contact() {
  const [phone, setPhone] = useState<string | undefined>("");
  const [phoneTouched, setPhoneTouched] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [contactInfo, setContactInfo] = useState<ContactInfo[] | null>(null);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: "success" | "error" }>({
    open: false,
    message: "",
    severity: "success",
  });

  const phoneError = phoneTouched && (!phone || !isValidPhoneNumber(phone));
  const emailError = email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  useEffect(() => {
    let isMounted = true;

    getContactInfos()
      .then((data) => {
        if (!isMounted) {
          return;
        }
        setContactInfo(data);
      })
      .catch(() => {
        if (!isMounted) {
          return;
        }
        setContactInfo(null);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const contactCards = useMemo(() => {
    if (!contactInfo || contactInfo.length === 0) {
      return fallbackContactCards;
    }

    const primary = contactInfo[0];
    return [
      { title: "Our Location", value: primary.address },
      { title: "Call Us", value: primary.phone },
      { title: "Email Us", value: primary.email },
    ];
  }, [contactInfo]);

  const isFormInvalid = !name.trim() || !email.trim() || !companyName.trim() || !message.trim() || phoneError || !phone || emailError;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPhoneTouched(true);

    if (isFormInvalid || !phone) {
      setSnackbar({ open: true, message: "Please complete all fields with valid values.", severity: "error" });
      return;
    }

    const parsed = parsePhoneNumber(phone);
    if (!parsed) {
      setSnackbar({ open: true, message: "Please enter a valid phone number.", severity: "error" });
      return;
    }

    setSubmitting(true);
    try {
      await submitEnquiry({
        name: name.trim(),
        company_name: companyName.trim(),
        country_code: String(parsed.countryCallingCode),
        phone: parsed.nationalNumber,
        email: email.trim(),
        message: message.trim(),
      });

      setName("");
      setEmail("");
      setCompanyName("");
      setMessage("");
      setPhone("");
      setPhoneTouched(false);
      setSnackbar({ open: true, message: "Your query has been submitted successfully.", severity: "success" });
    } catch {
      setSnackbar({ open: true, message: "Failed to submit enquiry. Please try again.", severity: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <PageSeo
        title="Contact Us"
        description="Contact PLC Automation for quotes, part availability, and support for your industrial automation sourcing needs."
      />
      <Box sx={{ py: { xs: 6, md: 8 }, backgroundColor: "info.main" }}>
        <Container maxWidth="md">
          <Typography variant="h3" textAlign="center" sx={{ mb: 1.5 }}>
            Get in Touch
          </Typography>
          <Typography textAlign="center" sx={{ color: "text.secondary" }}>
            We are here to assist with your industrial sourcing needs. Reach out and our team will respond quickly.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={2.5}>
          {contactCards.map((card) => (
            <Grid size={{ xs: 12, md: 4 }} key={card.title}>
              <Card>
                <CardContent sx={{ textAlign: "center" }}>
                  <Box sx={{ width: 34, height: 34, borderRadius: "50%", backgroundColor: "info.dark", mx: "auto", mb: 1.5 }} />
                  <Typography variant="h6" sx={{ mb: 0.8 }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: "text.secondary", whiteSpace: "pre-line" }}>
                    {card.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h4" textAlign="center" sx={{ mt: 7, mb: 3 }}>
          Find Us on the Map
        </Typography>
        <Box
          sx={{
            width: "100%",
            maxWidth: 960,
            mx: "auto",
            height: { xs: 320, sm: 380, md: 460 },
            borderRadius: 2,
            border: "1px solid",
            borderColor: "divider",
            overflow: "hidden",
            boxShadow: "0 8px 24px rgba(20, 32, 51, 0.08)",
          }}
          component="iframe"
          src={googleMapEmbedSrc}
          title="PLC Automation Office Location"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <Typography
          variant="body2"
          textAlign="center"
          sx={{ color: "text.secondary", mt: 1.5, whiteSpace: "pre-line" }}
        >
          {officeAddress}
        </Typography>

        <Typography variant="h4" textAlign="center" sx={{ mt: 7, mb: 3 }}>
          Send Us a Message
        </Typography>
        <Box sx={{ maxWidth: 650, mx: "auto" }} component="form" noValidate onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <TextField label="Your Name" fullWidth value={name} onChange={(event) => setName(event.target.value)} required />
            <TextField
              label="Your Email"
              type="email"
              fullWidth
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              error={emailError}
              helperText={emailError ? "Enter a valid email address." : " "}
              required
            />
            <TextField
              label="Company Name"
              fullWidth
              value={companyName}
              onChange={(event) => setCompanyName(event.target.value)}
              required
            />
            <Box>
              <Typography
                component="label"
                htmlFor="contact-phone"
                variant="body2"
                sx={{ color: phoneError ? "error.main" : "text.secondary", mb: 0.75, display: "block" }}
              >
                Your Phone Number
              </Typography>
              <Box
                sx={{
                  ".PhoneInput": {
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    borderRadius: 1,
                    border: "1px solid",
                    borderColor: phoneError ? "error.main" : "rgba(0, 0, 0, 0.23)",
                    px: 1.5,
                    py: 1.4,
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                    "&:focus-within": {
                      borderColor: phoneError ? "error.main" : "primary.main",
                      boxShadow: phoneError ? "0 0 0 1px #d32f2f" : "0 0 0 1px #1976d2",
                    },
                  },
                  ".PhoneInputCountrySelect": {
                    border: 0,
                    background: "transparent",
                    color: "inherit",
                    font: "inherit",
                    outline: 0,
                    pr: 1,
                  },
                  ".PhoneInputInput": {
                    border: 0,
                    background: "transparent",
                    color: "inherit",
                    font: "inherit",
                    outline: 0,
                    width: "100%",
                  },
                }}
              >
                <PhoneInput
                  id="contact-phone"
                  international
                  defaultCountry="SG"
                  countryCallingCodeEditable={false}
                  value={phone}
                  onChange={setPhone}
                  onBlur={() => setPhoneTouched(true)}
                  placeholder="Enter phone number"
                />
              </Box>
              <FormHelperText error={phoneError}>{phoneError ? "Enter a valid phone number." : " "}</FormHelperText>
            </Box>
            <TextField
              label="Your Message"
              fullWidth
              multiline
              minRows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              required
            />
            <Button variant="contained" size="large" type="submit" disabled={submitting || isFormInvalid}>
              Send Message
            </Button>
          </Stack>
        </Box>
      </Container>
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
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
