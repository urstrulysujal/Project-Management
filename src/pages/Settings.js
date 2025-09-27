import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import Card from '../components/Card';

const Settings = () => {
  return (
    <div className="p-6">
      <div className="text-center py-12">
        <SettingsIcon size={48} className="mx-auto text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Settings Page</h2>
        <p className="text-gray-600">This page is under development. Check back soon!</p>
      </div>
    </div>
  );
};

export default Settings;
