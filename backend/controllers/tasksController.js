// In-memory storage
let tasks = [];
let currentId = 1;

// Get all tasks
const getTasks = (req, res) => {
  res.json({ data: tasks });
};

// Create a new task
const createTask = (req, res) => {
  const title = req.body.title?.trim();  // ✅ Improvement 1
  
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  
  const newTask = {
    id: currentId++,
    title: title,
    completed: false,
    createdAt: new Date().toISOString()  // ✅ Improvement 3
  };
  
  tasks.push(newTask);
  res.status(201).json({ data: newTask });
};

// Update task status
const updateTask = (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;
  
  const task = tasks.find(t => t.id === parseInt(id));
  
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }
  
  if (typeof completed !== 'boolean') {
    return res.status(400).json({ error: "completed must be a boolean" });
  }
  
  task.completed = completed;
  res.json({ data: task });
};

// Delete a task
const deleteTask = (req, res) => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex(t => t.id === parseInt(id));
  
  if (taskIndex === -1) {
    return res.status(404).json({ error: "Task not found" });
  }
  
  tasks.splice(taskIndex, 1);
  res.json({ data: null });
};

module.exports = {
  getTasks,
  createTask,
  updateTask,
  deleteTask
};