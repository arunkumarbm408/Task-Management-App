import { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, X, MoreVertical, ChevronLeft, ChevronRight, Calendar, Clock, CheckSquare } from 'lucide-react';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [formData, setFormData] = useState({
        taskName: '',
        description: '',
        dueDate: '',
    });

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const tasksPerPage = 5;

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const response = await api.get('/tasks');
            setTasks(response.data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingTask) {
                const response = await api.put(`/tasks/${editingTask._id}`, formData);
                setTasks(tasks.map((task) => (task._id === editingTask._id ? response.data : task)));
                toast.success('Task updated successfully');
            } else {
                const response = await api.post('/tasks', formData);
                setTasks([...tasks, response.data]);
                toast.success('Task added successfully');
            }
            closeModal();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await api.delete(`/tasks/${id}`);
                setTasks(tasks.filter((task) => task._id !== id));
                toast.success('Task deleted successfully');
            } catch (error) {
                toast.error('Failed to delete task');
            }
        }
    };

    const openModal = (task = null) => {
        if (task) {
            setEditingTask(task);
            setFormData({
                taskName: task.taskName,
                description: task.description,
                dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
            });
        } else {
            setEditingTask(null);
            setFormData({ taskName: '', description: '', dueDate: '' });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
        setFormData({ taskName: '', description: '', dueDate: '' });
    };

    // Pagination Logic
    const indexOfLastTask = currentTasks => currentPage * tasksPerPage;
    const indexOfFirstTask = indexOfLastTask - tasksPerPage;
    const currentTasks = tasks.slice((currentPage - 1) * tasksPerPage, currentPage * tasksPerPage);
    const totalPages = Math.ceil(tasks.length / tasksPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB') + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toLowerCase();
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-800 p-4 md:p-8 font-sans text-gray-800">
            {/* Abstract Background Shapes (Same as Login) */}
            <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-500/30 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute top-[20%] right-[-5%] w-72 h-72 bg-pink-500/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Tasks <span className="text-yellow-400">Management</span>
                        </h1>
                        <p className="text-blue-200 text-sm mt-1">Organize your daily goals</p>
                    </div>

                    <button
                        onClick={() => openModal()}
                        className="mt-4 md:mt-0 flex items-center px-6 py-2.5 bg-white text-indigo-900 rounded-full hover:bg-yellow-400 hover:text-indigo-900 transition-all shadow-lg font-bold transform hover:scale-105"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        Add Task
                    </button>
                </div>

                {/* Table Layout Container */}
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-hidden shadow-2xl">

                    {/* Table Header */}
                    <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 text-sm font-bold text-blue-100 uppercase tracking-wider bg-black/20">
                        <div className="col-span-1">No</div>
                        <div className="col-span-3">Date & Time</div>
                        <div className="col-span-3">Task</div>
                        <div className="col-span-4">Description</div>
                        <div className="col-span-1 text-right">Action</div>
                    </div>

                    {/* Tasks List */}
                    <div className="divide-y divide-white/10">
                        {currentTasks.length > 0 ? (
                            currentTasks.map((task, index) => (
                                <div
                                    key={task._id}
                                    className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-6 text-white hover:bg-white/5 transition-colors group"
                                >
                                    <div className="col-span-1 font-medium text-blue-200">
                                        <span className="md:hidden font-semibold text-gray-400 mr-2">No:</span>
                                        {(currentPage - 1) * tasksPerPage + index + 1}
                                    </div>
                                    <div className="col-span-3 text-gray-100">
                                        <span className="md:hidden font-semibold text-gray-400 mr-2 block">Date:</span>
                                        <div className="flex items-center">
                                            <Calendar className="w-4 h-4 mr-2 text-yellow-400" />
                                            {formatDate(task.dueDate)}
                                        </div>
                                    </div>
                                    <div className="col-span-3 font-semibold text-white text-lg md:text-base">
                                        <span className="md:hidden font-semibold text-gray-400 mr-2 block">Task:</span>
                                        <div className="flex items-center">
                                            <CheckSquare className="w-4 h-4 mr-2 text-green-400" />
                                            {task.taskName}
                                        </div>
                                    </div>
                                    <div className="col-span-4 text-gray-300 text-sm">
                                        <span className="md:hidden font-semibold text-gray-400 mr-2 block">Desc:</span>
                                        {task.description}
                                    </div>
                                    <div className="col-span-1 flex justify-end relative">
                                        <div className="opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity flex space-x-3">
                                            <button
                                                onClick={() => openModal(task)}
                                                className="text-blue-300 hover:text-white transition-colors"
                                                title="Edit"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task._id)}
                                                className="text-red-400 hover:text-red-300 transition-colors"
                                                title="Delete"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-16">
                                <p className="text-blue-200 text-lg">No tasks found. Add a new task to get started!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pagination */}
                {tasks.length > tasksPerPage && (
                    <div className="flex justify-center mt-8 space-x-2">
                        <button
                            onClick={() => paginate(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`p-2 rounded-full ${currentPage === 1 ? 'text-white/30 cursor-not-allowed' : 'text-white hover:bg-white/20'}`}
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                onClick={() => paginate(i + 1)}
                                className={`w-10 h-10 rounded-full font-bold transition-all ${currentPage === i + 1
                                        ? 'bg-yellow-400 text-indigo-900 shadow-lg scale-110'
                                        : 'text-white hover:bg-white/20'
                                    }`}
                            >
                                {i + 1}
                            </button>
                        ))}

                        <button
                            onClick={() => paginate(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`p-2 rounded-full ${currentPage === totalPages ? 'text-white/30 cursor-not-allowed' : 'text-white hover:bg-white/20'}`}
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>
                )}

                {/* Modal (Keep white for contrast) */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
                        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
                            <div className="fixed inset-0 bg-indigo-900/90 bg-opacity-75 transition-opacity backdrop-blur-sm" onClick={closeModal}></div>
                            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
                            <div className="inline-block align-bottom bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-gray-100">
                                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                                    <div className="flex justify-between items-center mb-6">
                                        <h3 className="text-xl leading-6 font-bold text-gray-900" id="modal-title">
                                            {editingTask ? 'Edit Task' : 'Add New Task'}
                                        </h3>
                                        <button onClick={closeModal} className="text-gray-400 hover:text-gray-500 p-1 rounded-full"><X className="h-6 w-6" /></button>
                                    </div>
                                    <form onSubmit={handleSubmit}>
                                        <div className="space-y-5">
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-1">Task Name</label>
                                                <input type="text" name="taskName" value={formData.taskName} onChange={handleInputChange} required className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="e.g., Design Concept" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-1">Due Date</label>
                                                <input type="date" name="dueDate" value={formData.dueDate} onChange={handleInputChange} required className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                                                <textarea name="description" value={formData.description} onChange={handleInputChange} rows="3" className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" placeholder="Details..."></textarea>
                                            </div>
                                        </div>
                                        <div className="mt-8 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
                                            <button type="submit" className="w-full inline-flex justify-center rounded-lg border border-transparent shadow-md px-4 py-3 bg-gradient-to-r from-blue-900 to-indigo-900 text-base font-medium text-white hover:from-blue-800 hover:to-indigo-800 sm:col-start-2 sm:text-sm"> {editingTask ? 'Update' : 'Create'} </button>
                                            <button type="button" onClick={closeModal} className="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-3 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 sm:mt-0 sm:col-start-1 sm:text-sm"> Cancel </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
