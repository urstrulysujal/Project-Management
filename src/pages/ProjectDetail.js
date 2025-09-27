import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, Bot, X, Zap, RefreshCw } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import TaskCard from '../components/TaskCard';
import Modal from '../components/Modal';
import { mockProjects } from '../data/projects';
import { mockTasks } from '../data/tasks';
import { mockUsers } from '../data/users';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const selectedProject = mockProjects.find(p => p.id === parseInt(id));
  const [showAISummary, setShowAISummary] = useState(false);
  const [showNewTaskModal, setShowNewTaskModal] = useState(false);

  if (!selectedProject) {
    return <div>Project not found</div>;
  }

  const projectTasks = mockTasks.filter(task => task.projectId === selectedProject.id);
  const columns = [
    { id: 'todo', title: 'To Do', color: 'gray' },
    { id: 'in-progress', title: 'In Progress', color: 'blue' },
    { id: 'done', title: 'Done', color: 'green' },
    { id: 'blocked', title: 'Blocked', color: 'red' }
  ];

  return (
    <div className="flex h-full">
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <ChevronLeft size={20} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{selectedProject.name}</h1>
              <p className="text-gray-600">{selectedProject.description}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => setShowAISummary(!showAISummary)}>
              <Bot size={16} />
              AI Insights
            </Button>
            <Button onClick={() => setShowNewTaskModal(true)}>
              <Plus size={16} />
              New Task
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {columns.map((column) => (
            <div key={column.id} className="space-y-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
                  {projectTasks.filter(task => task.status === column.id).length}
                </span>
              </div>
              
              <div className="space-y-3">
                {projectTasks
                  .filter(task => task.status === column.id)
                  .map(task => (
                    <TaskCard key={task.id} task={task} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {showAISummary && (
        <div className="w-80 border-l border-gray-200 bg-gray-50 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <Bot size={20} className="text-blue-600" />
              AI Insights
            </h3>
            <button
              onClick={() => setShowAISummary(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <Card className="p-4">
              <h4 className="font-medium text-gray-900 mb-2">Project Statistics</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Completed:</span>
                  <span className="font-medium text-green-600">{projectTasks.filter(t => t.status === 'done').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>In Progress:</span>
                  <span className="font-medium text-blue-600">{projectTasks.filter(t => t.status === 'in-progress').length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Blocked:</span>
                  <span className="font-medium text-red-600">{projectTasks.filter(t => t.status === 'blocked').length}</span>
                </div>
              </div>
            </Card>

            <Card className="p-4">
              <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                <Zap size={16} className="text-yellow-500" />
                AI Summary
              </h4>
              <p className="text-sm text-gray-600">
                Project is progressing well with {selectedProject.progress}% completion. 
                The team is on track to meet the deadline. Consider addressing blocked tasks 
                to maintain momentum.
              </p>
            </Card>

            <Card className="p-4">
              <h4 className="font-medium text-gray-900 mb-2">Suggestions</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Review blocked tasks with team</li>
                <li>• Consider redistributing workload</li>
                <li>• Schedule progress review meeting</li>
              </ul>
            </Card>

            <Button variant="outline" className="w-full">
              <RefreshCw size={16} />
              Refresh Insights
            </Button>
          </div>
        </div>
      )}

      <Modal
        isOpen={showNewTaskModal}
        onClose={() => setShowNewTaskModal(false)}
        title="Create New Task"
      >
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Task Title</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter task title"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter task description"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assignee</label>
            <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
              <option value="">Select assignee</option>
              {mockUsers.map(user => (
                <option key={user.id} value={user.id}>{user.name}</option>
              ))}
            </select>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Bot size={16} className="text-blue-600" />
              <span className="text-sm font-medium text-blue-900">AI Suggestion</span>
            </div>
            <p className="text-sm text-blue-700">Suggested Assignee: Sarah Wilson (based on workload and expertise)</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={() => setShowNewTaskModal(false)} className="flex-1">
              Create Task
            </Button>
            <Button variant="outline" onClick={() => setShowNewTaskModal(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default ProjectDetail;
