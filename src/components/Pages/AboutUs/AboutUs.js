import React, { useState } from "react";
import "./AboutUs.css";
import Teachers from "./Teachers";
import Developers from "./Developers";
import Gallery from "./Gallery";
import FAQ from "./FAQ";

function AboutIntroSection() {
  return (
    <section className="about-section">
      <h1 className="about-title">About Uluka</h1>
      <p className="about-lead">
        Uluka is a structured learning platform for government exam aspirants,
        bringing videos, notes, and quizzes into one clean experience.
      </p>
    </section>
  );
}

function AboutStorySection() {
  return (
    <section className="about-section">
      <h2 className="section-title">How Uluka started</h2>
      <p className="about-text">
        Uluka began as a personal project by a government exam aspirant who was
        tired of jumping between scattered YouTube playlists, PDFs, and notes.
        The goal is to build one structured, chapter-wise home for exam
        preparation.
      </p>
    </section>
  );
}

function AboutTabsSection() {
  const [activeTab, setActiveTab] = useState("teachers");

  return (
    <section className="about-section">
      <div className="about-tabs-header">
        <button
          className={
            activeTab === "teachers" ? "about-tab active" : "about-tab"
          }
          onClick={() => setActiveTab("teachers")}
        >
          Our Teachers
        </button>
        <button
          className={
            activeTab === "developers" ? "about-tab active" : "about-tab"
          }
          onClick={() => setActiveTab("developers")}
        >
          Developers
        </button>
      </div>

      {activeTab === "teachers" ? <Teachers /> : <Developers />}
    </section>
  );
}


function AboutUs() {
  return (
    <div className="about-page">
      <AboutIntroSection />
      <AboutStorySection />
      <AboutTabsSection />
      <Gallery />
      <FAQ />
    </div>
  );
}

export default AboutUs;
