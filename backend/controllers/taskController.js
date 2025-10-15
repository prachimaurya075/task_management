const Task = require('../models/Task');
const User = require('../models/user');

// @desc    Create a new task
// @route   POST /api/tasks
// @access  Private
exports.createTask = async (req, res) => {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;

    try {
        const documents = req.files.map(file => ({
            filename: file.filename,
            path: file.path,
            mimetype: file.mimetype
        }));

        const task = new Task({
            title,
            description,
            status,
            priority,
            dueDate,
            assignedTo,
            createdBy: req.user.id,
            documents
        });

        const createdTask = await task.save();
        res.status(201).json(createdTask);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get all tasks with filtering, sorting, and pagination
// @route   GET /api/tasks
// @access  Private
exports.getTasks = async (req, res) => {
    try {
        const { status, priority, sortBy, sortOrder = 'asc' } = req.query;
        
        let query = {};

        // Regular users can only see tasks assigned to them or created by them
        if (req.user.role !== 'admin') {
            query = {
                $or: [
                    { assignedTo: req.user.id },
                    { createdBy: req.user.id }
                ]
            };
        }

        // Filtering
        if (status) query.status = status;
        if (priority) query.priority = priority;

        // Sorting
        const sortOptions = {};
        if (sortBy) {
            sortOptions[sortBy] = sortOrder === 'desc' ? -1 : 1;
        } else {
            sortOptions.dueDate = 1; // Default sort by due date ascending
        }

        const tasks = await Task.find(query)
            .populate('assignedTo', 'email')
            .populate('createdBy', 'email')
            .sort(sortOptions);
            
        res.json(tasks);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Get a single task by ID
// @route   GET /api/tasks/:id
// @access  Private
exports.getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate('assignedTo', 'email')
            .populate('createdBy', 'email');

        if (!task) {
            return res.status(404).json({ msg: 'Task not found' });
        }

        // Authorization check
        if (req.user.role !== 'admin' && task.assignedTo._id.toString() !== req.user.id && task.createdBy._id.toString() !== req.user.id) {
             return res.status(403).json({ msg: 'User not authorized to view this task' });
        }

        res.json(task);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
exports.updateTask = async (req, res) => {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;

    try {
        let task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ msg: 'Task not found' });
        }
        
        // Only the creator or an admin can update the task
        if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'User not authorized to update this task' });
        }
        
        // Build task object
        const taskFields = { title, description, status, priority, dueDate, assignedTo };
        if (req.files && req.files.length > 0) {
            const newDocuments = req.files.map(file => ({
                filename: file.filename,
                path: file.path,
                mimetype: file.mimetype
            }));
            // Here you could add logic to remove old files if needed
            taskFields.documents = [...task.documents, ...newDocuments].slice(0, 3); // Combine and limit to 3
        }

        task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: taskFields },
            { new: true }
        );

        res.json(task);
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
exports.deleteTask = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({ msg: 'Task not found' });
        }

        // Only the creator or an admin can delete the task
        if (req.user.role !== 'admin' && task.createdBy.toString() !== req.user.id) {
            return res.status(403).json({ msg: 'User not authorized to delete this task' });
        }
        
        // Here you should also add logic to delete the actual files from your storage (e.g., ./uploads)
        
        await task.deleteOne();

        res.json({ msg: 'Task removed' });
    } catch (error) {
        console.error(error.message);
        res.status(500).send('Server Error');
    }
};