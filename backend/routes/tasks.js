const express = require('express');
const router = express.Router();
const {
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    deleteTask
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All these routes are protected
router.use(protect);

router.route('/')
    .post(upload.array('documents', 3), createTask) // Apply upload middleware for create
    .get(getTasks);

router.route('/:id')
    .get(getTaskById)
    .put(upload.array('documents', 3), updateTask) // Apply upload middleware for update
    .delete(deleteTask);

module.exports = router;