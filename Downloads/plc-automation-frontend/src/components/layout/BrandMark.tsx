import { Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import companyLogo from "../../assets/company-logo.jpeg";

type BrandMarkProps = {
  compact?: boolean;
};

export default function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <Box
      component={RouterLink}
      to="/"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        textDecoration: "none",
        lineHeight: 0,
      }}
    >
      <Box
        component="img"
        src={companyLogo}
        alt="PLC Automation"
        sx={{
          width: compact ? { xs: 170, sm: 200, md: 220 } : { xs: 190, sm: 240, md: 300 },
          maxWidth: "100%",
          height: "auto",
          display: "block",
        }}
      />
    </Box>
  );
}
