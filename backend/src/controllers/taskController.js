const Task = require('../models/Task');

// 1. CREATE a new task
exports.createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    // We get the user ID from the 'protect' middleware (req.user.id)
    const newTask = await Task.create({
      title,
      description,
      user: req.user.id 
    });

    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ message: 'Error creating task' });
  }
};

// 2. GET all tasks for the logged-in user
exports.getTasks = async (req, res) => {
  try {
    // If user is admin, show everything. If not, only show their own.
    let tasks;
    if (req.user.role === 'admin') {
      tasks = await Task.find().populate('user', 'email'); // 'populate' shows the user's email too!
    } else {
      tasks = await Task.find({ user: req.user.id });
    }

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching tasks' });
  }
};


// 3. UPDATE a task (e.g., change status to 'completed')
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Check if the user owns the task (Security check!)
    if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    const updatedTask = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ message: 'Error updating task' });
  }
};

// 4. DELETE a task
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) return res.status(404).json({ message: 'Task not found' });

    // Only the owner or an admin can delete
    if (task.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }

    await task.deleteOne();
    res.json({ message: 'Task removed' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting task' });
  }
};
