import React from "react";
import "./Home.css";
import heroStudents from "../../../assets/images/hero-students.png";


function HeroSection() {
  return (
    <section className="home-hero">
      <div className="home-hero-text">
        <h1>Master Your </h1>
        <h1>Government Exam Journey</h1>
        <p>
          Structured videos, notes, quizzes, and exam guidance for SSC, Railway,
          NDA, CDS, and more — all in one place.
        </p>
        <div className="home-hero-actions">
          <a href="/videos" className="btn-primary">
            Explore Videos
          </a>
          <a href="/quizzes" className="btn-secondary">
            Practice Quizzes
          </a>
        </div>
        <div className="home-hero-meta">
          <span>🎯 Exam-focused content</span>
          <span>📚 Chapter-wise organization</span>
        </div>
      </div>

      <div className="home-hero-visual">
        <img
          src={heroStudents}
          alt="Students studying"
          className="home-hero-image"
        />
      </div>

    </section>
  );
}

function CircularStepsSection() {
  const steps = [
    {
      num: "01",
      title: "Login for personalization",
      desc: "Create your account to save progress and get exam-wise suggestions.",
      buttonLabel: "Login / Sign up",
      buttonType: "outline",
      href: "/login",
    },
    {
      num: "02",
      title: "Choose your exam",
      desc: "Select SSC, Railway, Banking, NDA, CDS or more to focus your journey.",
      buttonLabel: "Select exam",
      buttonType: "secondary",
      href: "#exam-strip", // or "/videos?mode=exam"
    },
    {
      num: "03",
      title: "Strengthen your basics",
      desc: "Watch chapter-wise videos to build strong fundamentals.",
      buttonLabel: "Go to Videos",
      buttonType: "primary",
      href: "/videos",
    },
    {
      num: "04",
      title: "Test your knowledge",
      desc: "Attempt quizzes to check understanding and improve speed.",
      buttonLabel: "Go to Quizzes",
      buttonType: "secondary",
      href: "/quizzes",
    },
    {
      num: "05",
      title: "Check your growth",
      desc: "Track your performance and progress in a future dashboard.",
      buttonLabel: "Dashboard (soon)",
      buttonType: "outline",
      href: "#",
      disabled: true,
    },
  ];

  return (
    <section className="home-steps-circular">
      <h2 className="section-title">Your Preparation Journey</h2>
      <p className="steps-subtitle">
        Follow these simple steps to organize your government exam preparation.
      </p>

      <div className="steps-cards">
        {steps.map((step) => (
          <div key={step.num} className="step-card">
            <div className="step-circle">
              <div className="step-circle-inner">
                <span className="step-circle-num">{step.num}</span>
                <span className="step-circle-label">STEP</span>
              </div>
            </div>

            <h3 className="step-card-title">{step.title}</h3>
            <p className="step-card-desc">{step.desc}</p>

            <a
              href={step.href}
              className={`step-card-btn ${
                step.buttonType === "primary"
                  ? "btn-primary small"
                  : step.buttonType === "secondary"
                  ? "btn-primary small"
                  : "btn-outline small"
              } ${step.disabled ? "step-btn-disabled" : ""}`}
              onClick={(e) => step.disabled && e.preventDefault()}
            >
              {step.buttonLabel}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}


function WhyUlukaSection() {
  const points = [
    {
      title: "Structured Syllabus",
      desc: "Chapters arranged exactly like exam syllabus for easy tracking.",
    },
    {
      title: "Concept + Practice",
      desc: "Videos, PDFs, and quizzes together for each chapter.",
    },
    {
      title: "Built by Aspirants",
      desc: "Designed from real exam experience and preparation.",
    },
    {
      title: "Exam-wise Organization",
      desc: "Content grouped by SSC, Railway, Banking, NDA, CDS and more.",
    },
  ];

  return (
    <section className="home-why-split">
      <div className="why-left">
        <p className="why-badge">Why Uluka</p>
        <h2>Built for serious government exam aspirants.</h2>
        <p className="why-text">
          Uluka brings videos, notes, quizzes, and tracking into one clean
          platform so you can focus on learning, not searching for resources.
        </p>
      </div>

      <div className="why-right">
        {points.map((item) => (
          <div key={item.title} className="why-tile">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}


function QuickShortcutsSection() {
  const shortcuts = [
    {
      title: "Start with Videos",
      desc: "Strengthen quant from basics to advanced.",
      href: "/videos",
      icon: "📐",
    },
    {
      title: "Boost with Study Material",
      desc: "Practice reasoning with chapter-wise videos.",
      href: "/study-material",
      icon: "🧠",
    },
    {
      title: "Check with Daily Quiz",
      desc: "Quick quizzes to keep you exam ready.",
      href: "/quizzes",
      icon: "📝",
    },
    {
      title: "Exam Info Hub",
      desc: "Stay updated about major government exams.",
      href: "/exam-info",
      icon: "📅",
    },
  ];

  return (
    <section className="home-shortcuts">
      <h2 className="shortcuts-title">Jump Right In</h2>
      <div className="shortcuts-grid">
        {shortcuts.map((item) => (
          <a key={item.title} href={item.href} className="shortcut-card fancy">
            <div className="shortcut-icon-wrap">
              <span className="shortcut-icon">{item.icon}</span>
            </div>
            <div className="shortcut-text">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}


function ContinueSection() {
  return (
    <section className="home-continue">
      <h2 className="section-title">Continue Where You Left</h2>
      <div className="continue-grid">
        <div className="continue-card">
          <span className="continue-label">Last watched video</span>
          <h3>Number System – Introduction</h3>
          <p>Mathematics • 12 min remaining</p>
          <a href="/videos/math" className="btn-outline">
            Resume Video
          </a>
        </div>
        <div className="continue-card">
          <span className="continue-label">Last quiz attempted</span>
          <h3>HCF &amp; LCM – Practice Quiz</h3>
          <p>Score: 7 / 10 • Try to beat your best.</p>
          <a href="/videos/math/hcf-lcm/quiz" className="btn-outline">
            Retake Quiz
          </a>
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "SSC Aspirant",
      text: "Uluka makes it easy to revise topics quickly with chapter-wise videos and notes.",
    },
    {
      name: "Railway Aspirant",
      text: "The structured layout keeps my preparation organized and less stressful.",
    },
  ];

  return (
    <section className="home-testimonials">
      <h2 className="section-title">What Aspirants Say</h2>
      <div className="testimonials-grid">
        {testimonials.map((t) => (
          <div key={t.name} className="testimonial-card">
            <p>“{t.text}”</p>
            <span className="testimonial-name">— {t.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function CommunityStrip() {
  return (
    <section className="home-community">
      <div className="community-content">
        <div>
          <h2>Stay Connected with Uluka</h2>
          <p>Get updates, reminders, and doubt support through our community.</p>
        </div>
        <div className="community-actions">
          <a href="#" className="btn-primary small">
            Join Telegram
          </a>
          <button className="btn-secondary small" disabled>
            Android App (Coming soon)
          </button>
        </div>
      </div>
    </section>
  );
}

function HomeCTASection() {
  return (
    <section className="home-cta">
      <div className="home-cta-inner">
        <div>
          <h2>Ready to start your journey?</h2>
          <p>Begin with free Maths lectures and build your foundations today.</p>
        </div>
        <a href="/videos/math" className="btn-primary">
          Start with Maths
        </a>
      </div>
    </section>
  );
}

function Home() {
  return (
    <div className="home-page">
      <HeroSection />
      <CircularStepsSection />
      <WhyUlukaSection />
      <QuickShortcutsSection />
      <ContinueSection />
      <TestimonialsSection />
      <CommunityStrip />
      <HomeCTASection />
    </div>
  );
}

export default Home;
