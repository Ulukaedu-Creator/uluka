import React from "react";
import TeacherCard from "../../Common/TeacherCard/TeacherCard";
import { teachers } from "../../../data/teachersData";

function Teachers() {
  return (
    <section className="about-section teachers-section">
      <h2 className="section-title">Our Teachers</h2>
      <div className="about-people-grid">
        {teachers.map((t) => (
          <TeacherCard key={t.id} {...t} />
        ))}
      </div>
    </section>
  );
}


export default Teachers;
