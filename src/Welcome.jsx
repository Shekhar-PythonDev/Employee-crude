import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome to Our Company
          </h1>
          <div className="flex space-x-4">
            <Link to="/login" className="text-gray-500 hover:text-gray-900">
              Login
            </Link>
            <Link to="/register" className="text-gray-500 hover:text-gray-900">
              Register
            </Link>
          </div>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <div className="border-4 border-dashed border-gray-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Employee Management System
                </h2>
                <p className="text-gray-600">
                  Manage your employees with ease.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Welcome;
