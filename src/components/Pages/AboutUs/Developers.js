import React from "react";
import TeacherCard from "../../Common/TeacherCard/TeacherCard";
import { developers } from "../../../data/developersData";

function Developers() {
  return (
    <section className="about-section teachers-section">
      <h2 className="section-title">Developers</h2>
      <div className="about-people-grid">
        {developers.map((dev) => (
          <TeacherCard
            key={dev.id}
            name={dev.name}
            expertise={dev.role}
            image={dev.image}
            specializations={dev.expertise}
            bio={dev.bio}
            socials={dev.socials}
          />
        ))}
      </div>
    </section>
  );
}


export default Developers;
