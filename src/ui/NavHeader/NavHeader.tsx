import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material"
import { Assignment, List, Add } from "@mui/icons-material"
import { useNavigate, useLocation } from "react-router-dom"

const NavHeader = () => {
  const navigate = useNavigate()
  const currentPath = useLocation()
  
  const goToDashboard = () => {
    navigate("/dashboard")
  }
  
  const goToCreate = () => {
    navigate("/create")
  }
  
  return (
    <AppBar 
      position="static" 
      sx={{ 
        background: "#000000",
        borderBottom: "3px solid #e31937"
      }}
    >
      <Toolbar sx={{ px: { xs: 2, sm: 4 } }}>
        <Assignment sx={{ mr: 1.5, fontSize: 28, color: "#e31937" }} />
        <Typography 
          variant="h5" 
          sx={{ 
            flexGrow: 1, 
            fontWeight: 700,
            color: "#ffffff",
            textTransform: "uppercase"
          }}
        >
          Доска задач
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button 
            color="inherit" 
            onClick={goToDashboard}
            startIcon={<List />}
            sx={{
              bgcolor: currentPath.pathname === "/dashboard" ? "#e31937" : "transparent",
              color: "#ffffff",
              "&:hover": {
                bgcolor: "#e31937"
              },
              px: 2,
              py: 1,
              textTransform: "none",
              fontWeight: 600
            }}
          >
            Список
          </Button>
          <Button 
            color="inherit" 
            onClick={goToCreate}
            startIcon={<Add />}
            sx={{
              bgcolor: currentPath.pathname === "/create" ? "#e31937" : "transparent",
              color: "#ffffff",
              "&:hover": {
                bgcolor: "#e31937"
              },
              px: 2,
              py: 1,
              textTransform: "none",
              fontWeight: 600
            }}
          >
            Новая задача
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default NavHeader
