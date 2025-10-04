import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  TextField,
  Button,
  Card,
  CardContent,
  IconButton,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function TaskApp() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <>
      
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Task Manager</Typography>
        </Toolbar>
      </AppBar>

      
<Container maxWidth="md" sx={{ mt: 4 }}>
  <Card>
    <CardContent>
      <Typography variant="h5" gutterBottom>
        Add New Task
      </Typography>
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <TextField
          label="Task"
          variant="outlined"
          fullWidth
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <Button variant="contained" color="primary" onClick={addTask}>
          Add
        </Button>
      </div>

      <Typography variant="h6" gutterBottom>
        Task List
      </Typography>
      <List>
        {tasks.map((t, index) => (
          <ListItem
            key={index}
            secondaryAction={
              <IconButton
                edge="end"
                color="error"
                onClick={() => deleteTask(index)}
              >
                <DeleteIcon />
              </IconButton>
            }
          >
            <ListItemText primary={t} />
          </ListItem>
        ))}
      </List>
    </CardContent>
  </Card>

  <Typography
    variant="body1"
    align="center"
    sx={{ mt: 4, color: "text.secondary" }}
  >
    Thank You
  </Typography>
</Container>

    </>
  );
}
