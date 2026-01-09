import React, { useState } from "react";
import "./SubjectCard.css";

function SubjectCard({
  icon,
  title,
  description,
  videoCount,
  duration,
  bgImage,
  onClick,
}) {
  const [isHovered, setIsHovered] = useState(false);

  const cardStyle = isHovered
    ? { backgroundImage: `url(${bgImage})` }
    : {};

  return (
    <div
      className={
        "subject-card" + (isHovered ? " subject-card-hovered" : "")
      }
      style={cardStyle}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="subject-card-icon-wrap">
        <img src={icon} alt={title} className="subject-card-icon" />
      </div>
      <h3 className="subject-card-title">{title}</h3>
      <p className="subject-card-desc">{description}</p>
      <div className="subject-card-meta">
        <span>Videos: {videoCount}</span>
        <span>Duration: {duration}</span>
      </div>
    </div>
  );
}

export default SubjectCard;
