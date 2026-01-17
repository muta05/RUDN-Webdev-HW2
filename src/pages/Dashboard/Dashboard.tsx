import { Box, CircularProgress } from "@mui/material"
import { useTodoData } from "../../hooks/useTodoData"
import ColumnBox from "../../ui/ColumnBox/ColumnBox"

const Dashboard = () => {
  const { data, isLoading } = useTodoData()
  
  if (isLoading) {
    return (
      <Box sx={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        height: "100%",
        width: "100%"
      }}>
        <CircularProgress size={60} />
      </Box>
    )
  }
  
  if (!data) {
    return null
  }

  const todoTasks = data.filter(task => task.status === 0)
  const inProgressTasks = data.filter(task => task.status === 1)
  const doneTasks = data.filter(task => task.status === 2)

  return (
    <Box sx={{ 
      display: "flex", 
      justifyContent: "space-around", 
      gap: 4,
      p: 4,
      minHeight: "100%",
      background: "#0a0a0a"
    }}>
      <ColumnBox title="К выполнению" status={0} tasks={todoTasks} />
      <ColumnBox title="В работе" status={1} tasks={inProgressTasks} />
      <ColumnBox title="Выполнено" status={2} tasks={doneTasks} />
    </Box>
  )
}

export default Dashboard
