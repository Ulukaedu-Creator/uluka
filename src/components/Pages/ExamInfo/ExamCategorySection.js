import React, { useState } from 'react';
import ExamCard from './ExamCard';
import './ExamCategorySection.css';

const ExamCategorySection = ({ title, exams }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleExams = isExpanded ? exams : exams.slice(0, 10);

  if (exams.length === 0) return null;

  return (
    <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-8">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        {visibleExams.map((exam) => (
          <ExamCard key={exam.id} exam={exam} />
        ))}
      </div>
      {exams.length > 10 && (
        <div className="text-center">
          <button
            className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? 'Collapse It' : 'Load More'}
          </button>
        </div>
      )}
    </section>
  );
};

export default ExamCategorySection;
