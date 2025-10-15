import React from 'react';
import TaskCard from './TaskCard';

const TaskList = ({ tasks, onEditTask }) => {
  // Agar koi task nahi hai to ek saaf message dikhayein
  if (!tasks || tasks.length === 0) {
    return (
      <div className="text-center p-10 bg-white rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-700">No Tasks Found</h3>
        <p className="text-gray-500 mt-2">You can get started by creating a new task.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {/* Saare tasks par map karke TaskCard component render karein */}
      {tasks.map((task) => (
        <TaskCard key={task._id} task={task} onEdit={onEditTask} />
      ))}
    </div>
  );
};

export default TaskList;
