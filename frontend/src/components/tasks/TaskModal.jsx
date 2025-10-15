import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { createTask } from '../../features/tasks/taskSlice';
// Jab aap 'updateTask' functionality banayenge, to use yahan import karna hoga.
// import { updateTask } from '../../features/tasks/taskSlice';

const TaskModal = ({ isOpen, onClose, taskToEdit }) => {
  // Form ke data ko manage karne ke liye state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'To Do',
    priority: 'Medium',
    dueDate: '',
  });

  // Upload ki jaane wali files ko manage karne ke liye state
  const [files, setFiles] = useState([]);
  const dispatch = useDispatch();

  // useEffect ka istemal karke form ko "Create" ya "Edit" mode ke liye taiyaar karna
  useEffect(() => {
    // Agar 'taskToEdit' prop mein data hai, to yeh "Edit" mode hai
    if (taskToEdit) {
      setFormData({
        title: taskToEdit.title,
        description: taskToEdit.description,
        status: taskToEdit.status,
        priority: taskToEdit.priority,
        // Date ko input[type="date"] ke liye sahi format (YYYY-MM-DD) mein convert karna
        dueDate: new Date(taskToEdit.dueDate).toISOString().split('T')[0],
      });
    } else {
      // Agar 'taskToEdit' prop khali hai, to yeh "Create" mode hai. Form ko reset karein.
      setFormData({
        title: '',
        description: '',
        status: 'To Do',
        priority: 'Medium',
        dueDate: '',
      });
    }
  }, [taskToEdit, isOpen]); // Yeh effect tab chalega jab taskToEdit ya isOpen prop badlega

  // Form fields mein badlaav ko handle karna
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // File input mein badlaav ko handle karna
  const handleFileChange = (e) => {
    // User 3 se zyada files na select kar paaye
    if (e.target.files.length > 3) {
        alert("Aap sirf 3 documents attach kar sakte hain.");
        e.target.value = null; // File selection ko clear karein
        return;
    }
    setFiles([...e.target.files]);
  };

  // Form submit hone par
  const handleSubmit = (e) => {
    e.preventDefault(); // Page reload hone se rokein
    
    // File upload ke liye 'FormData' object ka istemal zaroori hai
    const taskData = new FormData();

    // Form ke saare data ko FormData object mein daalein
    Object.keys(formData).forEach(key => taskData.append(key, formData[key]));
    
    // Agar files hain, to unhe bhi append karein
    files.forEach(file => {
        taskData.append('documents', file);
    });
    
    if (taskToEdit) {
      // **EDIT LOGIC YAHAN AAYEGA**
      // dispatch(updateTask({ id: taskToEdit._id, data: taskData }));
      alert('Update functionality abhi integrate karni hai!'); // Abhi ke liye placeholder
    } else {
      // Naye task ke liye 'createTask' action ko dispatch karein
      dispatch(createTask(taskData));
    }

    onClose(); // Form submit hone ke baad modal ko band kar dein
  };

  // Agar modal open nahi hai (isOpen false hai), to component ko render na karein
  if (!isOpen) return null;

  return (
    // Modal ka outer container
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4">
      {/* Modal ka content area */}
      <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg max-h-full overflow-y-auto">
        
        {/* Modal ka Title */}
        <h2 className="text-2xl font-bold mb-4">{taskToEdit ? 'Task Edit Karein' : 'Naya Task Banayein'}</h2>
        
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" required />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full mt-1 p-2 border rounded-md"></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700">Priority</label>
                <select name="priority" value={formData.priority} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700">Due Date</label>
                <input type="date" name="dueDate" value={formData.dueDate} onChange={handleChange} className="w-full mt-1 p-2 border rounded-md" required />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Documents Attach Karein (PDF, 3 max)</label>
            <input type="file" name="documents" onChange={handleFileChange} className="w-full mt-1 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" multiple accept=".pdf" />
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 pt-4 border-t">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">{taskToEdit ? 'Update Karein' : 'Create Karein'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;