import React, { useState, useEffect } from "react";
import "./CentralGovtTab.css";

const CENTRAL_QUIZZES = [
  {
    id: "upsc-gs",
    exam: "upsc",
    name: "UPSC CSE – General Studies",
    tests: 45,
    description:
      "GS Paper I, II, III, IV with previous year questions and model tests.",
    color: "gradient-blue",
  },
  {
    id: "upsc-optional",
    exam: "upsc",
    name: "UPSC Optional – History",
    tests: 32,
    description:
      "Advanced history preparation with case studies and detailed analysis.",
    color: "gradient-purple",
  },
  {
    id: "ssc-cgl",
    exam: "ssc",
    name: "SSC CGL – Quantitative Aptitude",
    tests: 55,
    description:
      "Algebra, geometry, trigonometry with 10 years of previous year questions.",
    color: "gradient-green",
  },
  {
    id: "ssc-chsl",
    exam: "ssc",
    name: "SSC CHSL – English Language",
    tests: 38,
    description:
      "Grammar, comprehension, vocabulary for CHSL Tier I & Tier II.",
    color: "gradient-orange",
  },
  {
    id: "railways-ntpc",
    exam: "railways",
    name: "Railway RRB NTPC – General Awareness",
    tests: 42,
    description:
      "Current affairs, history, geography tailored for RRB NTPC exams.",
    color: "gradient-red",
  },
  {
    id: "psu-ongc",
    exam: "psu",
    name: "PSU (ONGC, SAIL) – Technical",
    tests: 28,
    description:
      "Engineering and technical subjects for central PSU recruitment.",
    color: "gradient-pink",
  },
  {
    id: "upsc-nda",
    exam: "upsc",
    name: "UPSC NDA – Mathematics",
    tests: 40,
    description:
      "Complete NDA maths preparation with chapter-wise and full mocks.",
    color: "gradient-blue",
  },
  {
    id: "ssc-mts",
    exam: "ssc",
    name: "SSC MTS – Reasoning",
    tests: 35,
    description:
      "Reasoning questions, series, patterns for SSC MTS Tier I practice.",
    color: "gradient-green",
  },
  {
    id: "psu-drdo",
    exam: "psu",
    name: "DRDO – General Knowledge",
    tests: 25,
    description:
      "Science and general awareness focused for DRDO recruitment exams.",
    color: "gradient-pink",
  },
];

const CENTRAL_FILTERS = [
  { id: "all", label: "All" },
  { id: "upsc", label: "UPSC" },
  { id: "ssc", label: "SSC" },
  { id: "railways", label: "Railways" },
  { id: "psu", label: "PSU (ISRO, DRDO, etc.)" },
];

function CentralGovtTab() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const filteredQuizzes = CENTRAL_QUIZZES.filter((quiz) => {
    const matchesFilter = activeFilter === "all" || quiz.exam === activeFilter;
    const text = (quiz.name + " " + quiz.description).toLowerCase();
    const matchesSearch = text.includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="central-govt-tab">
      <div className="central-inner">
        {/* search */}
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search quiz name or subject..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="search-btn">🔍</button>
        </div>

        {/* vertical filters block */}
        <div className="filters-panel">
          <h3 className="filters-title">Exams</h3>
          <div className="filters-list">
            {CENTRAL_FILTERS.map((f) => (
              <button
                key={f.id}
                className={
                  "filter-btn" + (activeFilter === f.id ? " filter-btn-active" : "")
                }
                onClick={() => setActiveFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3-column grid of cards */}
        <div className="quizzes-grid">
          {filteredQuizzes.length ? (
            filteredQuizzes.map((quiz) => (
              <div key={quiz.id} className={`quiz-card ${quiz.color}`}>
                <div className="quiz-card-content">
                  <h4 className="quiz-name">{quiz.name}</h4>
                  <p className="quiz-description">{quiz.description}</p>
                  <div className="quiz-meta">
                    <span className="test-count">📋 {quiz.tests} tests</span>
                  </div>
                </div>
                <button className="quiz-start-btn">Start →</button>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No quizzes found. Try different filters or search text.</p>
            </div>
          )}
        </div>
      </div>

      {showScrollTop && (
        <button
          className="scroll-top-btn"
          onClick={scrollToTop}
          aria-label="Scroll to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default CentralGovtTab;
