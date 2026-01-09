import React, { useState } from 'react';
import ExamCategorySection from './ExamCategorySection';
import './AboutExams.css';

const mockExamsByCategory = {
  allIndia: [
    { id: 1, name: 'UPSC Civil Services (CSE/IAS)', logo: '/images/exams/upsc.png', desc: 'Prestigious exam for IAS, IPS, IFS officers. Highest competition in India.' },
    { id: 2, name: 'SSC CGL', logo: '/images/exams/ssc.png', desc: 'Combined Graduate Level for Group B/C posts in ministries.' },
    // Add all 15 from list...
    { id: 15, name: 'Indian Forest Service (IFoS)', logo: '/images/exams/ifos.png', desc: 'For forest service officers via UPSC.' },
  ],
  stateGovt: [
    { id: 16, name: 'HPSC HCS (Haryana Civil Services)', logo: '/images/exams/hpsc.png', desc: 'Haryana state admin services.' },
    // Full 15...
  ],
  bank: [
    { id: 31, name: 'SBI PO', logo: '/images/exams/sbi.png', desc: 'Probationary Officer in State Bank of India.' },
    // Full 15...
  ],
  railway: [
    { id: 46, name: 'RRB NTPC', logo: '/images/exams/rrb.png', desc: 'Non-Technical Popular Categories.' },
    // Full 15...
  ],
  defence: [
    { id: 61, name: 'UPSC NDA', logo: '/images/exams/nda.png', desc: 'National Defence Academy entry.' },
    // Full 15...
  ],
};

const categories = [
  { key: 'allIndia', title: 'All India Exams' },
  { key: 'stateGovt', title: 'State Govt Exams' },
  { key: 'bank', title: 'Bank Exams' },
  { key: 'railway', title: 'Railway Exams' },
  { key: 'defence', title: 'Defence Exams' },
];

const AboutExams = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExams = categories.map(cat => ({
    ...cat,
    exams: mockExamsByCategory[cat.key].filter(exam =>
      exam.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.desc.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }));

  return (
    <div className="space-y-12">
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Search exams..."
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {filteredExams.map((cat) => (
        <ExamCategorySection
          key={cat.key}
          title={cat.title}
          exams={cat.exams}
        />
      ))}
    </div>
  );
};

export default AboutExams;
