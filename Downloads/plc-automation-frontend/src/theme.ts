import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0F3D91",
      dark: "#0A2D6E",
      light: "#2F67CE",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#1E88E5",
      dark: "#1565C0",
      light: "#64B5F6",
      contrastText: "#FFFFFF",
    },
    background: {
      default: "#F5F7FB",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#142033",
      secondary: "#5E6C84",
    },
    divider: "#DFE4EE",
    info: {
      main: "#EAF2FF",
      dark: "#DCEAFF",
      light: "#F4F8FF",
      contrastText: "#0F3D91",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    h1: { fontSize: "2.8rem", fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: "2.2rem", fontWeight: 700, lineHeight: 1.25 },
    h3: { fontSize: "1.8rem", fontWeight: 700, lineHeight: 1.3 },
    h4: { fontSize: "1.45rem", fontWeight: 700, lineHeight: 1.35 },
    h5: { fontSize: "1.2rem", fontWeight: 700, lineHeight: 1.4 },
    h6: { fontSize: "1rem", fontWeight: 700, lineHeight: 1.45 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: "#F5F7FB",
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: "#FFFFFF",
          color: "#142033",
          borderBottom: "1px solid #DFE4EE",
          boxShadow: "none",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          paddingInline: 18,
          minHeight: 40,
        },
        containedPrimary: {
          boxShadow: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          border: "1px solid #E6EBF2",
          boxShadow: "0 2px 10px rgba(20, 32, 51, 0.06)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 7,
          fontWeight: 600,
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          border: "1px solid #E3E8F1",
          boxShadow: "none",
          "&::before": {
            display: "none",
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          minHeight: 38,
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 38,
          borderRadius: 8,
          paddingInline: 14,
        },
      },
    },
  },
});

export default theme;
