import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask } from '../../features/tasks/taskSlice';

// Priority aur Status ke liye alag-alag rang
const priorityColors = { High: 'bg-red-500', Medium: 'bg-yellow-500', Low: 'bg-green-500' };
const statusColors = { 'To Do': 'bg-gray-400', 'In Progress': 'bg-blue-500', 'Done': 'bg-teal-500' };

const TaskCard = ({ task, onEdit }) => {
  const dispatch = useDispatch();

  const handleDelete = () => {
    // Delete karne se pehle confirmation poochhein
    if (window.confirm('Kya aap is task ko delete karna chahte hain?')) {
      dispatch(deleteTask(task._id));
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col justify-between h-full">
      {/* Task ka upar ka hissa (content) */}
      <div>
        <div className="flex justify-between items-start">
          <h3 className="text-lg font-bold text-gray-800 break-words pr-2">{task.title}</h3>
          <span className={`flex-shrink-0 ml-2 px-2 py-1 text-xs font-semibold text-white rounded-full ${priorityColors[task.priority]}`}>
            {task.priority}
          </span>
        </div>
        <p className="mt-2 text-sm text-gray-600 break-words">{task.description}</p>
        <div className="mt-4">
            {/* Agar documents hain to unka count dikhayein */}
            {task.documents && task.documents.length > 0 && (
                <div className="text-sm text-gray-500">
                    <span className="font-semibold">Attachments:</span> {task.documents.length} file(s)
                </div>
            )}
        </div>
      </div>
      
      {/* Task ka neeche ka hissa (details aur actions) */}
      <div className="mt-4 border-t pt-2">
        <div className="flex justify-between items-center mb-2">
          <span className={`px-2 py-1 text-xs font-semibold text-white rounded-full ${statusColors[task.status]}`}>
            {task.status}
          </span>
          <span className="text-sm text-gray-500">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        </div>
        <div className="flex justify-end space-x-3 mt-2">
          <button onClick={() => onEdit(task)} className="text-sm text-blue-600 hover:underline font-medium">Edit</button>
          <button onClick={handleDelete} className="text-sm text-red-600 hover:underline font-medium">Delete</button>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;

