import React from "react";
import { useNavigate } from "react-router-dom";
import SubjectCard from "../../Common/SubjectCard/SubjectCard";
import { subjectsVideos } from "../../../data/subjectsData";
import calculatorIcon from "../../../assets/icons/videos-icon.svg";
import brainIcon from "../../../assets/icons/study-material-icon.svg";
import "./Videos.css";

const iconMap = {
  calculator: calculatorIcon,
  brain: brainIcon,
  // add more mappings
};

function Videos() {
  const navigate = useNavigate();

  const handleSubjectClick = (subjectId) => {
    navigate(`/videos/${subjectId}`);
  };

  return (
    <div className="videos-page">
      <h1 className="videos-title">Subject List</h1>
      <div className="videos-grid">
        {subjectsVideos.map((subj) => (
          <SubjectCard
            key={subj.id}
            icon={iconMap[subj.iconKey]}
            title={subj.name}
            description={subj.description}
            videoCount={subj.videoCount}
            duration={subj.duration}
            bgImage={subj.bgImage}
            onClick={() => handleSubjectClick(subj.id)}
          />
        ))}

      </div>
    </div>
  );
}

export default Videos;
