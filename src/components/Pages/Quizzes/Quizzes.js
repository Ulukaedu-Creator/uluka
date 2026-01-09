import React, { useState } from "react";
import CentralGovtTab from './CentralGovtTab';
import "./Quizzes.css";

const TABS = [
  { id: "all", label: "All Exams" },
  { id: "central", label: "Central Govt." },
  { id: "state", label: "State Govt." },
  { id: "railwayBank", label: "Railway & Bank" },
  { id: "policeDefence", label: "Police & Defence" },
  { id: "subjectWise", label: "Subject Wise" },
  { id: "otherQuiz", label: "Other Quiz" },
];

function Quizzes() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    setSearchTerm("");
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="quiz-page">

      <div className="quiz-tabs">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            className={
              "quiz-tab-btn" +
              (activeTab === tab.id ? " quiz-tab-btn-active" : "")
            }
            onClick={() => handleTabClick(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="quiz-search-bar">
        <input
          type="text"
          placeholder="Search exam, subject or chapter..."
          value={searchTerm}
          onChange={handleSearchChange}
        />
        <button className="quiz-search-btn">Search</button>
      </div>

      <section className="quiz-content">
        {activeTab === "all" && (
          <div>
            <h2>All Exams</h2>
            <p className="quiz-subtitle">
              Mixed quizzes for SSC, Railway, Defence, Banking and more.
            </p>
          </div>
        )}

        {activeTab === "central" && <CentralGovtTab />}


        {activeTab === "state" && (
          <div>
            <h2>State Govt. Exams</h2>
            <p className="quiz-subtitle">
              Focus on OPSC, OSSC and other state-level exams.
            </p>
          </div>
        )}

        {activeTab === "railwayBank" && (
          <div>
            <h2>Railway & Bank</h2>
            <p className="quiz-subtitle">
              Practice for RRB NTPC, Group D, IBPS, SBI and other banking exams.
            </p>
          </div>
        )}

        {activeTab === "policeDefence" && (
          <div>
            <h2>Police & Defence</h2>
            <p className="quiz-subtitle">
              Quizzes for SSC GD, state police, NDA, CDS and other defence exams.
            </p>
          </div>
        )}

        {activeTab === "subjectWise" && (
          <div>
            <h2>Subject Wise</h2>
            <p className="quiz-subtitle">
              test your knowledge chapter wise.
            </p>
          </div>
        )}

        {activeTab === "otherQuiz" && (
          <div>
            <h2>Other Quizzes</h2>
            <p className="quiz-subtitle">
              other quizzes page
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Quizzes;
