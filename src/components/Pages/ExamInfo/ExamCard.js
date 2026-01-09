import React from 'react';
import './ExamCard.css';

const ExamCard = ({ exam }) => {
  return (
    <div className="group bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer">
      <div className="flex items-start space-x-4 mb-4">
        <img
          src={exam.logo}
          alt={`${exam.name} logo`}
          className="w-12 h-12 rounded-lg object-cover shadow-md group-hover:scale-110 transition-transform"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg text-gray-900 leading-tight group-hover:text-blue-600">
            {exam.name}
          </h3>
        </div>
      </div>
      <p className="text-sm text-gray-600 leading-relaxed mb-6 line-clamp-3">
        {exam.desc}
      </p>
      <a
        href={`/exam-details/${exam.id}`} // Future details page
        className="inline-block text-blue-600 hover:text-blue-800 font-medium text-sm underline"
      >
        More Detailed Info →
      </a>
    </div>
  );
};

export default ExamCard;

