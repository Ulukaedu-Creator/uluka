import React, { useState } from 'react';
import AboutExams from './AboutExams'; // Adjust path: src/components/Pages/ExamInfo/AboutExams.js
import CurrentExams from './CurrentExams';
import UpcomingExams from './UpcomingExams';
import './ExamInfo.css';

const ExamInfo = () => {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-12">
        Exam Information
      </h1>
      <div className="max-w-7xl mx-auto">
        <div className="flex bg-white border-b border-gray-200 rounded-lg overflow-hidden">
          <button
            className={`px-6 py-4 font-semibold text-lg flex-1 ${activeTab === 'current' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('current')}
          >
            Current Exams
          </button>
          <button
            className={`px-6 py-4 font-semibold text-lg flex-1 ${activeTab === 'upcoming' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming Exams
          </button>
          <button
            className={`px-6 py-4 font-semibold text-lg flex-1 ${activeTab === 'about' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('about')}
          >
            About Exam
          </button>
        </div>
        <div className="mt-6">
          {activeTab === 'current' && <CurrentExams />}
          {activeTab === 'upcoming' && <UpcomingExams />}
          {activeTab === 'about' && <AboutExams />}
        </div>
      </div>
    </div>
  );
};

export default ExamInfo;
