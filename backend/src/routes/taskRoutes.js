const express = require('express');
const router = express.Router();
// This line should contain ALL four functions and only appear ONCE:
const { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController'); 
const { protect } = require('../middleware/authMiddleware');

// 1. Create and Get
router.post('/', protect, createTask);
router.get('/', protect, getTasks);

// 2. Update and Delete
router.put('/:id', protect, updateTask);
router.delete('/:id', protect, deleteTask);

module.exports = router;