import { Box, TextField, Button, Paper, Typography, Container } from "@mui/material"
import { Add, Title, Description } from "@mui/icons-material"
import { useState } from "react"
import { useTodoData, updateTodos } from "../../hooks/useTodoData"
import type { TodoItem } from "../../types/TodoItem"
import { useNavigate } from "react-router-dom"
import { useQueryClient } from "@tanstack/react-query"

const CreateTask = () => {
  const { data } = useTodoData()
  const [name, setName] = useState("")
  const [desc, setDesc] = useState("")
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const addTask = () => {
    if (!data) {
      return
    }
    if (!name.trim()) {
      return
    }
    
    let maxId = 0
    if (data.length > 0) {
      maxId = Math.max(...data.map(task => task.todoId))
    }
    
    const newTask: TodoItem = {
      todoId: maxId + 1,
      headline: name,
      detail: desc,
      createdOn: new Date().toISOString(),
      status: 0
    }
    
    const updatedTasks = [...data, newTask]
    updateTodos(updatedTasks)
    queryClient.setQueryData(["todosData"], updatedTasks)
    navigate("/dashboard")
  }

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
          <Box sx={{ display: "flex", alignItems: "center", mb: 3, pb: 2, borderBottom: "2px solid #e31937" }}>
            <Add sx={{ fontSize: 28, color: "#e31937", mr: 1.5 }} />
            <Typography variant="h5" sx={{ fontWeight: 700, color: "#ffffff" }}>
              Создать новую задачу
            </Typography>
          </Box>
          
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Title sx={{ mr: 1, color: "#e31937" }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#e31937" }}>
                Название задачи
              </Typography>
            </Box>
            <TextField 
              fullWidth 
              placeholder="Введите название задачи"
              value={name} 
              onChange={e => setName(e.target.value)} 
              sx={{ 
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#000000",
                  color: "#ffffff",
                  "& fieldset": {
                    borderColor: "#333333"
                  },
                  "&:hover fieldset": {
                    borderColor: "#e31937"
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#e31937"
                  }
                },
                "& .MuiInputBase-input": {
                  color: "#ffffff"
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "#666666"
                }
              }}
            />
            
            <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
              <Description sx={{ mr: 1, color: "#e31937" }} />
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#e31937" }}>
                Описание задачи
              </Typography>
            </Box>
            <TextField 
              fullWidth 
              multiline
              rows={4}
              placeholder="Введите описание задачи (необязательно)"
              value={desc} 
              onChange={e => setDesc(e.target.value)} 
              sx={{ 
                mb: 3,
                "& .MuiOutlinedInput-root": {
                  bgcolor: "#000000",
                  color: "#ffffff",
                  "& fieldset": {
                    borderColor: "#333333"
                  },
                  "&:hover fieldset": {
                    borderColor: "#e31937"
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#e31937"
                  }
                },
                "& .MuiInputBase-input": {
                  color: "#ffffff"
                },
                "& .MuiInputBase-input::placeholder": {
                  color: "#666666"
                }
              }}
            />
          </Box>
          
          <Button 
            variant="contained" 
            onClick={addTask}
            disabled={!name.trim()}
            startIcon={<Add />}
            sx={{
              background: "#e31937",
              px: 4,
              py: 1.5,
              textTransform: "none",
              fontWeight: 600,
              "&:hover": {
                background: "#c1121f"
              },
              "&:disabled": {
                background: "#333333",
                color: "#666666"
              }
            }}
          >
            Создать задачу
          </Button>
        </Paper>
      </Container>
    </Box>
  )
}

export default CreateTask
