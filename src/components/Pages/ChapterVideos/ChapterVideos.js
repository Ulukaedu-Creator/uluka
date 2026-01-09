import React from "react";
import { useParams } from "react-router-dom";

function ChapterVideos() {
  const { subjectId, chapterId } = useParams();

  return (
    <div style={{ padding: "8px 8px 24px" }}>
      <h1>Videos for {chapterId}</h1>
      <p>Subject: {subjectId}</p>
      {/* later: show video thumbnails based on these IDs */}
    </div>
  );
}

export default ChapterVideos;
