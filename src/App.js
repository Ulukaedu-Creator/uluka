import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./components/Pages/Home/Home";
import Videos from "./components/Pages/Videos/Videos";
import VideoChapters from "./components/Pages/VideoChapters/VideoChapters";
import StudyMaterial from "./components/Pages/StudyMaterial/StudyMaterial";
import Quizzes from "./components/Pages/Quizzes/Quizzes";
import ExamInfo from "./components/Pages/ExamInfo/ExamInfo";
import Courses from "./components/Pages/Courses/Courses";
import AboutUs from "./components/Pages/AboutUs/AboutUs";
import ContactUs from "./components/Pages/ContactUs/ContactUs";
import ChapterVideos from "./components/Pages/ChapterVideos/ChapterVideos";
import ChapterQuiz from "./components/Pages/ChapterQuiz/ChapterQuiz";
import Tools from './components/Pages/Tools/Tools';



function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/videos/:subjectId" element={<VideoChapters />} />
          <Route path="/study-material" element={<StudyMaterial />} />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/exam-info" element={<ExamInfo />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/videos/:subjectId/:chapterId/videos" element={<ChapterVideos />} />
          <Route path="/videos/:subjectId/:chapterId/quiz" element={<ChapterQuiz />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
