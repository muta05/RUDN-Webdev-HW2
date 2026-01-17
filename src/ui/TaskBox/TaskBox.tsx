import { Card, CardContent, Typography, Box } from "@mui/material"
import { ArrowForward } from "@mui/icons-material"
import type { TodoItem } from "../../types/TodoItem"
import { useNavigate } from "react-router-dom"

type Props = { task: TodoItem }

const TaskBox = ({ task }: Props) => {
  const navigate = useNavigate()
  
  const handleClick = () => {
    navigate(`/task/${task.todoId}`)
  }
  
  return (
    <Card 
      elevation={1}
      sx={{ 
        mb: 1.5,
        cursor: "pointer",
        "&:hover": {
          bgcolor: "#000000"
        },
        border: "1px solid #333333",
        borderLeft: "3px solid #e31937",
        bgcolor: "#1a1a1a"
      }}
      onClick={handleClick}
    >
      <CardContent sx={{ p: 2 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
          <Typography 
            variant="caption" 
            sx={{ 
              color: "#e31937",
              fontWeight: 700
            }}
          >
            #{task.todoId}
          </Typography>
          <ArrowForward sx={{ fontSize: 16, color: "#e31937" }} />
        </Box>
        <Typography 
          variant="body1" 
          sx={{ 
            color: "#ffffff",
            fontSize: "0.95rem"
          }}
        >
          {task.headline}
        </Typography>
      </CardContent>
    </Card>
  )
}

export default TaskBox
