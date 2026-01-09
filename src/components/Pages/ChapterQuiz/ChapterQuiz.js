import React from "react";
import { useParams } from "react-router-dom";

function ChapterQuiz() {
  const { subjectId, chapterId } = useParams();

  return (
    <div style={{ padding: "8px 8px 24px" }}>
      <h1>Quiz for {chapterId}</h1>
      <p>Subject: {subjectId}</p>
      {/* later: load quiz questions for this chapter */}
    </div>
  );
}

export default ChapterQuiz;
