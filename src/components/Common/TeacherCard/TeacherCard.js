import React from "react";
import "./TeacherCard.css";

function TeacherCard({
  name,
  expertise,
  image,
  specializations,
  bio,
  socials = {},
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="teacher-card pro">
      <div className="teacher-card-header">
        <div className="teacher-avatar-lg">
          {image ? (
            <div className="teacher-avatar-placeholder-lg">{initials}</div>
          ) : (
            <div className="teacher-avatar-placeholder-lg">{initials}</div>
          )}
        </div>
        <div>
          <h3 className="teacher-name-lg">{name}</h3>
          <p className="teacher-role-lg">{expertise}</p>
          {Array.isArray(specializations) && specializations.length > 0 && (
              <p className="teacher-tags-lg">{specializations.join(" • ")}</p>
           )}

        </div>
      </div>

      {bio && <p className="teacher-bio-lg">{bio}</p>}

      <div className="teacher-socials">
        {socials.instagram && (
          <a href={socials.instagram} target="_blank" rel="noreferrer">
            IG
          </a>
        )}
        {socials.telegram && (
          <a href={socials.telegram} target="_blank" rel="noreferrer">
            TG
          </a>
        )}
        {socials.whatsapp && (
          <a href={socials.whatsapp} target="_blank" rel="noreferrer">
            WA
          </a>
        )}
        {socials.youtube && (
          <a href={socials.youtube} target="_blank" rel="noreferrer">
            YT
          </a>
        )}
      </div>
    </div>
  );
}

export default TeacherCard;
