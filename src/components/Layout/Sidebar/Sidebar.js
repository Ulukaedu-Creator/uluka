import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

// import your SVG icons
import homeIcon from "../../../assets/icons/home-icon.svg";
import videosIcon from "../../../assets/icons/videos-icon.svg";
import studyIcon from "../../../assets/icons/study-material-icon.svg";
import quizzesIcon from "../../../assets/icons/quizzes-icon.svg";
import examInfoIcon from "../../../assets/icons/exam-info-icon.svg";
import coursesIcon from "../../../assets/icons/courses-icon.svg";
import contactIcon from "../../../assets/icons/contact-icon.svg";
import aboutIcon from "../../../assets/icons/about-icon.svg";
import toolsIcon from "../../../assets/icons/tools-icon.svg";
import menuIcon from "../../../assets/icons/menu-icon.svg";
import ulukaLogo from "../../../assets/images/uluka-logo.png";


function Sidebar() {
  const [isExpanded, setIsExpanded] = useState(false); // default closed

  const toggleSidebar = () => {
    setIsExpanded((prev) => !prev);
  };

  const navItems = [
    { to: "/", label: "Home", icon: homeIcon, exact: true },
    { to: "/videos", label: "Videos", icon: videosIcon },
    { to: "/study-material", label: "Study Material", icon: studyIcon },
    { to: "/quizzes", label: "Quizzes", icon: quizzesIcon },
    { to: "/exam-info", label: "Exam Info", icon: examInfoIcon },
    { to: '/tools', label: 'Tools', icon: toolsIcon },
    { to: "/courses", label: "Courses", icon: coursesIcon },
    { to: "/about", label: "About Us", icon: aboutIcon },
    { to: "/contact", label: "Contact Us", icon: contactIcon },
  ];

  return (
    <div className="sidebar-wrapper">
      <aside className={`sidebar ${isExpanded ? "expanded" : "collapsed"}`}>
        <div className="sidebar-top">
          {/* Logo only when expanded */}
          {isExpanded && (
            <div className="sidebar-logo">
              <img
                src={ulukaLogo} // or import from src/assets/images
                alt="Uluka logo"
                className="sidebar-logo-img"
              />
              <span className="sidebar-logo-text">Uluka</span>
            </div>
          )}

          {/* Hamburger button */}
          <button
            className="sidebar-toggle"
            onClick={toggleSidebar}
            aria-label="Toggle navigation"
          >
            <img src={menuIcon} alt="Menu" className="sidebar-toggle-icon" />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.exact}
              className={({ isActive }) =>
                "sidebar-link" + (isActive ? " active" : "")
              }
            >
              <div className="sidebar-icon-wrap">
                <img src={item.icon} alt={item.label} className="sidebar-icon" />
              </div>
              {isExpanded && <span className="sidebar-text">{item.label}</span>}
            </NavLink>
          ))}
        </nav>
      </aside>
    </div>
  );
}

export default Sidebar;
