import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { chaptersBySubject } from "../../../data/chaptersData";
import videoIcon from "../../../assets/icons/videos-icon.svg";
import pdfIcon from "../../../assets/icons/pdf-icon.svg";
import notesIcon from "../../../assets/icons/notes-icon.svg";
import "./VideoChapters.css";

const subjectNames = {
  math: "Mathematics",
  reasoning: "Reasoning",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  ancienthis: "Ancient History",
  medhis: "Medioval History",
  modhis: "Modern History",
  polity: "polity",
  geography: "Geography",
  economics: "Economics",
   
  // add others
};

function VideoChapters() {
  const { subjectId } = useParams();
  const navigate = useNavigate();
  const chapters = chaptersBySubject[subjectId] || [];

  const openVideos = (chapterId) => {
    navigate(`/videos/${subjectId}/${chapterId}/videos`);
  };

  const openQuiz = (chapterId) => {
    navigate(`/videos/${subjectId}/${chapterId}/quiz`);
  };

  const downloadPdf = (pdfUrl) => {
    if (!pdfUrl) return;
    // force browser download / open
    window.open(pdfUrl, "_blank");
  };

  // inside JSX:
  return (
    <div className="chapters-page">
      {/* header ... */}

      <div className="chapters-list">
        {chapters.map((chapter) => (
          <div
            key={chapter.id}
            className={
              "chapter-row"
            }
          >
            <div className="chapter-info">
              <span className="chapter-title">{chapter.title}</span>
            </div>

            <div className="chapter-actions">
              {chapter.hasVideo && (
                <button
                  className="chapter-action-btn"
                  title="Watch videos"
                  onClick={() => openVideos(chapter.id)}
                >
                  <img src={videoIcon} alt="Videos" />
                </button>
              )}

              {chapter.hasPdf && (
                <button
                  className="chapter-action-btn"
                  title="Download PDF"
                  onClick={() => downloadPdf(chapter.pdfUrl)}
                >
                  <img src={notesIcon} alt="PDF" />
                </button>
              )}

              {chapter.hasNotes && (
                <button
                  className="chapter-action-btn"
                  title="Chapter quiz"
                  onClick={() => openQuiz(chapter.id)}
                >
                  <img src={pdfIcon} alt="Quiz" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default VideoChapters;
