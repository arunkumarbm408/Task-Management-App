import { Edit, Trash2, Calendar, Clock } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete }) => {
    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    const isOverdue = new Date(task.dueDate) < new Date() && new Date(task.dueDate).setHours(0, 0, 0, 0) !== new Date().setHours(0, 0, 0, 0);

    return (
        <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
                <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{task.taskName}</h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{task.description}</p>
                    <div className="flex items-center text-xs text-gray-500 space-x-3">
                        <div className={`flex items-center ${isOverdue ? 'text-red-500 font-medium' : ''}`}>
                            <Calendar className="w-3.5 h-3.5 mr-1" />
                            {formatDate(task.dueDate)}
                        </div>
                        <div className="flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-1" />
                            Created: {formatDate(task.createdAt)}
                        </div>
                    </div>
                </div>
                <div className="flex space-x-2 ml-4">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-colors"
                    >
                        <Edit className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TaskItem;
