import { Routes, Route, Navigate } from "react-router-dom"
import { ThemeProvider, createTheme, Box } from "@mui/material"
import NavHeader from "./ui/NavHeader/NavHeader"
import Dashboard from "./pages/Dashboard/Dashboard"
import CreateTask from "./pages/CreateTask/CreateTask"
import TaskInfo from "./pages/TaskInfo/TaskInfo"

const theme = createTheme({
  palette: {
    primary: {
      main: "#000000",
      light: "#1a1a1a",
      dark: "#000000"
    },
    secondary: {
      main: "#e31937",
      light: "#ff4757",
      dark: "#c1121f"
    },
    background: {
      default: "#0a0a0a",
      paper: "#1a1a1a"
    },
    text: {
      primary: "#ffffff",
      secondary: "#b8b8b8"
    }
  },
  typography: {
    fontFamily: '"Roboto Condensed", "Arial Black", "Arial", sans-serif',
    fontWeightMedium: 700,
    fontWeightBold: 900,
    h4: {
      fontWeight: 900,
      letterSpacing: "0.05em",
      color: "#ffffff",
      textTransform: "uppercase"
    },
    h5: {
      fontWeight: 900,
      letterSpacing: "0.03em",
      color: "#ffffff",
      textTransform: "uppercase"
    },
    h6: {
      fontWeight: 700,
      letterSpacing: "0.02em",
      color: "#ffffff",
      textTransform: "uppercase"
    },
    button: {
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.1em"
    }
  },
  shape: {
    borderRadius: 0
  }
})

const AppRoot = () => {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ width: "100%", height: "100vh", display: "flex", flexDirection: "column" }}>
        <NavHeader />
        <Box sx={{ flex: 1, overflow: "auto" }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create" element={<CreateTask />} />
            <Route path="/task/:tid" element={<TaskInfo />} />
          </Routes>
        </Box>
      </Box>
    </ThemeProvider>
  )
}

export default AppRoot
