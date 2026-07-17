// controllers/taskController.js

// Mock Database Array
let tasks = [
    { id: 1, title: "Setup Project", description: "Initialize Git and Express", status: "completed" },
    { id: 2, title: "Design Slides", description: "Create PowerPoint template", status: "pending" }
];

// 1. GET ALL TASKS
const getTasks = (req, res) => {
    res.json(tasks);
};

// 2. CREATE A TASK
const createTask = (req, res) => {
    const { title, description } = req.body;
    if (!title || !description) {
        return res.status(400).json({ error: "Title and description are required" });
    }
    
    const newTask = {
        id: tasks.length ? tasks[tasks.length - 1].id + 1 : 1,
        title,
        description,
        status: "pending" // Default status
    };
    
    tasks.push(newTask);
    res.status(201).json(newTask);
};

// 3. UPDATE A TASK (Full or Partial Status Change)
const updateTask = (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    
    if (!task) {
        return res.status(404).json({ error: "Task not found" });
    }
    
    const { title, description, status } = req.body;
    if (title) task.title = title;
    if (description) task.description = description;
    if (status) task.status = status;
    
    res.json({ message: "Task updated successfully", task });
};

// 4. DELETE A TASK
const deleteTask = (req, res) => {
    const id = parseInt(req.params.id);
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
        return res.status(404).json({ error: "Task not found" });
    }
    
    tasks.splice(taskIndex, 1);
    res.json({ message: `Task ${id} has been deleted successfully` });
};

module.exports = { getTasks, createTask, updateTask, deleteTask };