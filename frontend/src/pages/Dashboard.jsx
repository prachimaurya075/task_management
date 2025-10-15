import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getTasks, reset } from '../features/tasks/taskSlice';

// Import Components
import Navbar from '../components/layout/Navbar';
import TaskList from '../components/tasks/TaskList';
import TaskModal from '../components/tasks/TaskModal';
import TaskFilter from '../components/tasks/TaskFilter';
import Spinner from '../components/common/Spinner';
import Button from '../components/common/Button';

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // State for managing the create/edit modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  // Get state from the Redux store
  const { token } = useSelector((state) => state.auth);
  const { tasks, isLoading, isError, message } = useSelector((state) => state.tasks);

  useEffect(() => {
    // If there is an error or the user is not logged in, navigate away
    if (isError) {
      console.error(message);
    }
    if (!token) {
      navigate('/login');
    }

    // Fetch tasks from the server
    dispatch(getTasks());

    // Reset task state when the component unmounts
    return () => {
      dispatch(reset());
    };
  }, [token, isError, message, navigate, dispatch]);

  // Handler to open the modal for creating a new task
  const handleOpenModalForCreate = () => {
    setTaskToEdit(null); // Ensure no task is being edited
    setIsModalOpen(true);
  };

  // Handler to open the modal for editing an existing task
  const handleOpenModalForEdit = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  // Handler to close the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTaskToEdit(null); // Clear the task being edited
  };

  if (isLoading) {
    return <Spinner />;
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />

      <main className="container mx-auto p-4 md:p-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-3xl font-bold text-gray-800">Task Dashboard</h2>
          <Button onClick={handleOpenModalForCreate} className="w-full md:w-auto">
            + Add New Task
          </Button>
        </div>

        {/* Task Filter Component */}
        <TaskFilter />

        {/* Task List Component */}
        <div className="mt-6">
          <TaskList tasks={tasks} onEdit={handleOpenModalForEdit} />
        </div>
      </main>

      {/* The Create/Edit Modal */}
      {isModalOpen && (
        <TaskModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          taskToEdit={taskToEdit}
        />
      )}
    </div>
  );
};

export default Dashboard;

