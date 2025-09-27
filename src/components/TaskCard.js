import React from 'react';
import { Calendar } from 'lucide-react';
import Avatar from './Avatar';
import Card from './Card';
import { mockUsers } from '../data/users';

const TaskCard = ({ task }) => {
  const assignee = mockUsers.find(u => u.id === task.assigneeId);
  const priorityColors = {
    high: 'bg-red-100 text-red-800',
    medium: 'bg-yellow-100 text-yellow-800',
    low: 'bg-green-100 text-green-800'
  };

  return (
    <Card className="p-4 mb-3 cursor-move hover:shadow-md transition-shadow">
      <div className="space-y-3">
        <h4 className="font-medium text-gray-900">{task.title}</h4>
        <p className="text-sm text-gray-600">{task.description}</p>
        
        <div className="flex items-center justify-between">
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityColors[task.priority]}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          {assignee && <Avatar user={assignee} size="sm" />}
        </div>
        
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Calendar size={12} />
          {new Date(task.dueDate).toLocaleDateString()}
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
