import { Box, Typography, Paper } from "@mui/material"
import TaskBox from "../TaskBox/TaskBox"
import type { TodoItem } from "../../types/TodoItem"

type Props = { title: string, status: number, tasks: TodoItem[] }

const ColumnBox = ({ title, status, tasks }: Props) => {
  const columnColors = [
    { bg: "#1a1a1a", text: "#ffffff", accent: "#e31937", border: "#e31937" },
    { bg: "#000000", text: "#ffffff", accent: "#e31937", border: "#e31937" },
    { bg: "#1a1a1a", text: "#ffffff", accent: "#ffd700", border: "#ffd700" }
  ]
  const currentColor = columnColors[status]
  
  return (
    <Box sx={{ 
      flex: 1,
      maxWidth: "400px",
      display: "flex",
      flexDirection: "column"
    }}>
      <Paper 
        elevation={2}
        sx={{ 
          p: 2,
          mb: 2,
          background: currentColor.bg,
          color: currentColor.text,
          border: `2px solid ${currentColor.border}`
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, textAlign: "center", mb: 0.5 }}>
          {title}
        </Typography>
        <Typography variant="body2" sx={{ textAlign: "center", color: currentColor.accent }}>
          {tasks.length} {tasks.length === 1 ? "задача" : tasks.length < 5 ? "задачи" : "задач"}
        </Typography>
      </Paper>
      <Box sx={{ 
        flex: 1,
        overflowY: "auto",
        pr: 1,
        "&::-webkit-scrollbar": {
          width: "8px"
        },
        "&::-webkit-scrollbar-track": {
          background: "rgba(0,0,0,0.05)",
          borderRadius: "10px"
        },
        "&::-webkit-scrollbar-thumb": {
          background: "rgba(0,0,0,0.2)",
          borderRadius: "10px",
          "&:hover": {
            background: "rgba(0,0,0,0.3)"
          }
        }
      }}>
        {tasks.length === 0 ? (
          <Paper 
            elevation={0}
            sx={{ 
              p: 3, 
              textAlign: "center", 
              bgcolor: "#1a1a1a",
              border: "1px solid #333333"
            }}
          >
            <Typography variant="body2" sx={{ color: "#666666" }}>
              Нет задач
            </Typography>
          </Paper>
        ) : (
          tasks.map(t => <TaskBox key={t.todoId} task={t} />)
        )}
      </Box>
    </Box>
  )
}

export default ColumnBox
