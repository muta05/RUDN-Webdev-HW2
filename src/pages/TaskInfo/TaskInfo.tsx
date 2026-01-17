import { Box, Typography, Button, Paper, Container, Chip } from "@mui/material"
import { Delete, CheckCircle, Work, PlayArrow } from "@mui/icons-material"
import { useParams, useNavigate } from "react-router-dom"
import { useTodoData, updateTodos } from "../../hooks/useTodoData"
import { useQueryClient } from "@tanstack/react-query"

const TaskInfo = () => {
  const { tid } = useParams()
  const { data } = useTodoData()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  
  if (!data) return null
  const task = data.find(x => x.todoId === Number(tid))
  if (!task) return null

  const setStatus = (newStatus: number) => {
    const updatedTasks = data.map(item => {
      if (item.todoId === task.todoId) {
        return {...item, status: newStatus}
      }
      return item
    })
    updateTodos(updatedTasks)
    queryClient.setQueryData(["todosData"], updatedTasks)
    navigate("/dashboard")
  }

  const deleteTask = () => {
    const updatedTasks = data.filter(item => item.todoId !== task.todoId)
    updateTodos(updatedTasks)
    queryClient.setQueryData(["todosData"], updatedTasks)
    navigate("/dashboard")
  }

  const statusNames = ["К выполнению", "В работе", "Выполнено"]
  const statusColors = ["#e31937", "#e31937", "#ffd700"]
  const statusIcons = [<PlayArrow key="0" />, <Work key="1" />, <CheckCircle key="2" />]

  return (
    <Box sx={{ 
      minHeight: "100%",
      background: "#0a0a0a",
      py: 4,
      px: 2
    }}>
      <Container maxWidth="md">
        <Paper 
          elevation={2}
          sx={{ 
            p: 3,
            background: "#1a1a1a",
            border: "2px solid #e31937"
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3, pb: 2, borderBottom: "2px solid #e31937" }}>
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#ffffff" }}>
              Задача #{task.todoId}
            </Typography>
            <Chip 
              label={statusNames[task.status]} 
              icon={statusIcons[task.status]}
              sx={{ 
                bgcolor: statusColors[task.status],
                color: "#000000",
                fontWeight: 700
              }}
            />
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#e31937", mb: 1 }}>
              Название
            </Typography>
            <Typography variant="h6" sx={{ color: "#ffffff", mb: 3, fontWeight: 600 }}>
              {task.headline}
            </Typography>

            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#e31937", mb: 1 }}>
              Описание
            </Typography>
            <Paper 
              elevation={0}
              sx={{ 
                p: 2, 
                bgcolor: "#000000",
                mb: 3,
                minHeight: 80,
                border: "1px solid #333333"
              }}
            >
              <Typography variant="body1" sx={{ color: "#b8b8b8" }}>
                {task.detail || "Описание отсутствует"}
              </Typography>
            </Paper>

            <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#e31937", mb: 1 }}>
              Дата создания
            </Typography>
            <Typography variant="body1" sx={{ color: "#b8b8b8", mb: 2 }}>
              {new Date(task.createdOn).toLocaleDateString("ru-RU", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit"
              })}
            </Typography>
          </Box>

          <Box sx={{ pt: 2, borderTop: "2px solid #e31937", mb: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#ffffff" }}>
              Изменить статус
            </Typography>
            <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
              <Button 
                variant={task.status === 0 ? "contained" : "outlined"} 
                onClick={() => setStatus(0)}
                startIcon={<PlayArrow />}
                sx={{
                  flex: 1,
                  minWidth: "150px",
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 600,
                  ...(task.status === 0 ? {
                    background: "#e31937",
                    color: "#000000",
                    "&:hover": {
                      background: "#c1121f"
                    }
                  } : {
                    borderColor: "#666666",
                    color: "#ffffff",
                    "&:hover": {
                      borderColor: "#e31937",
                      bgcolor: "#000000"
                    }
                  })
                }}
              >
                К выполнению
              </Button>
              <Button 
                variant={task.status === 1 ? "contained" : "outlined"} 
                onClick={() => setStatus(1)}
                startIcon={<Work />}
                sx={{
                  flex: 1,
                  minWidth: "150px",
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 600,
                  ...(task.status === 1 ? {
                    background: "#e31937",
                    color: "#000000",
                    "&:hover": {
                      background: "#c1121f"
                    }
                  } : {
                    borderColor: "#666666",
                    color: "#ffffff",
                    "&:hover": {
                      borderColor: "#e31937",
                      bgcolor: "#000000"
                    }
                  })
                }}
              >
                В работе
              </Button>
              <Button 
                variant={task.status === 2 ? "contained" : "outlined"} 
                onClick={() => setStatus(2)}
                startIcon={<CheckCircle />}
                sx={{
                  flex: 1,
                  minWidth: "150px",
                  py: 1.5,
                  textTransform: "none",
                  fontWeight: 600,
                  ...(task.status === 2 ? {
                    background: "#ffd700",
                    color: "#000000",
                    "&:hover": {
                      background: "#ffed4e"
                    }
                  } : {
                    borderColor: "#666666",
                    color: "#ffffff",
                    "&:hover": {
                      borderColor: "#ffd700",
                      bgcolor: "#000000"
                    }
                  })
                }}
              >
                Выполнено
              </Button>
            </Box>
          </Box>

          <Box sx={{ pt: 2, borderTop: "2px solid #e31937" }}>
            <Button 
              color="error" 
              variant="contained" 
              onClick={deleteTask}
              startIcon={<Delete />}
              fullWidth
              sx={{
                py: 1.5,
                textTransform: "none",
                fontWeight: 600,
                background: "#e31937",
                "&:hover": {
                  background: "#c1121f"
                }
              }}
            >
              Удалить задачу
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default TaskInfo
