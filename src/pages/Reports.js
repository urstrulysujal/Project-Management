import React from 'react';
import { BarChart3, Download } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { mockProjects } from '../data/projects';
import { mockReports } from '../data/reports';

const Reports = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-gray-600">AI-generated project insights and analytics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockProjects.map((project) => (
          <Card key={project.id} className="p-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900">{project.name}</h3>
                <p className="text-sm text-gray-600">Progress: {project.progress}%</p>
              </div>

              <div className="space-y-2">
                <Button variant="outline" className="w-full">
                  <BarChart3 size={16} />
                  Generate Report
                </Button>
                <Button variant="outline" className="w-full">
                  <Download size={16} />
                  Download PDF
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Reports</h2>
        <div className="space-y-4">
          {mockReports.map((report) => {
            const project = mockProjects.find(p => p.id === report.projectId);
            return (
              <Card key={report.id} className="p-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-gray-900">{report.title}</h3>
                    <span className="text-sm text-gray-500">{new Date(report.generatedAt).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-700">Project: {project?.name}</p>
                  <p className="text-sm text-gray-600">{report.content}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Download size={14} />
                      Download
                    </Button>
                    <Button variant="outline" size="sm">
                      View Full Report
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Reports;
