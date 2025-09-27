import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Bot } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';
import Avatar from '../components/Avatar';
import Modal from '../components/Modal';
import { mockProjects } from '../data/projects';
import { mockUsers } from '../data/users';

const Projects = () => {
  const navigate = useNavigate();
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);

  const NewProjectModal = () => (
    <Modal
      isOpen={showNewProjectModal}
      onClose={() => setShowNewProjectModal(false)}
      title="Create New Project"
    >
      <form className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
          <input
            type="text"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter project name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter project description"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
          <input
            type="date"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button onClick={() => setShowNewProjectModal(false)} className="flex-1">
            Create Project
          </Button>
          <Button variant="outline" onClick={() => setShowNewProjectModal(false)}>
            Cancel
          </Button>
        </div>
      </form>
    </Modal>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600">Manage all your projects in one place</p>
        </div>
        <Button onClick={() => setShowNewProjectModal(true)}>
          <Plus size={16} />
          New Project
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.id} className="p-6 cursor-pointer hover:scale-105 transition-transform" onClick={() => {
            navigate(`/projects/${project.id}`);
          }}>
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{project.description}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  project.progress >= 80 ? 'bg-green-100 text-green-800' :
                  project.progress >= 50 ? 'bg-blue-100 text-blue-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {project.status}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <ProgressBar progress={project.progress} />
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Tasks:</span>
                  <span className="ml-1 font-medium">{project.tasksCompleted}/{project.totalTasks}</span>
                </div>
                <div>
                  <span className="text-gray-600">Due:</span>
                  <span className="ml-1 font-medium">{new Date(project.dueDate).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex -space-x-2">
                  {project.teamMembers.map((memberId) => {
                    const member = mockUsers.find(u => u.id === memberId);
                    return member ? (
                      <Avatar key={member.id} user={member} size="sm" />
                    ) : null;
                  })}
                </div>
                <Button variant="outline" size="sm" onClick={(e) => {
                  e.stopPropagation();
                }}>
                  <Bot size={14} />
                  AI Summary
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Project Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{mockProjects.length}</div>
            <div className="text-sm text-gray-600">Total Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {mockProjects.filter(p => p.progress >= 80).length}
            </div>
            <div className="text-sm text-gray-600">Near Completion</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {mockProjects.reduce((acc, p) => acc + p.tasksCompleted, 0)}
            </div>
            <div className="text-sm text-gray-600">Tasks Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(mockProjects.reduce((acc, p) => acc + p.progress, 0) / mockProjects.length)}%
            </div>
            <div className="text-sm text-gray-600">Avg Progress</div>
          </div>
        </div>
      </Card>

      <NewProjectModal />
    </div>
  );
};

export default Projects;
