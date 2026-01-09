import React, { useState } from "react";
import "./Gallery.css";

const galleryItems = [
  {
    id: 1,
    src: "/images/gallery-1.jpg",
    alt: "Students studying with Uluka",
    caption: "Focused practice session with Uluka videos.",
  },
  {
    id: 2,
    src: "/images/gallery-2.jpg",
    alt: "Notebook and laptop",
    caption: "Structured notes and chapter-wise PDFs.",
  },
  {
    id: 3,
    src: "/images/gallery-3.jpg",
    alt: "Quiz screen",
    caption: "Quick quizzes to test daily progress.",
  },
  {
    id: 4,
    src: "/images/gallery-4.jpg",
    alt: "Exam prep vibe",
    caption: "Calm, distraction‑free exam preparation.",
  },
  {
    id: 5,
    src: "/images/gallery-5.jpg",
    alt: "Uluka interface",
    caption: "Clean interface built for government exam aspirants.",
  },
  {
    id: 6,
    src: "/images/gallery-6.jpg",
    alt: "Uluka interface",
    caption: "Clean interface built for government exam aspirants.",
  },
  {
    id: 7,
    src: "/images/gallery-7.jpg",
    alt: "Uluka interface",
    caption: "Clean interface built for government exam aspirants.",
  },
];

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const openLightbox = (index) => {
    setActiveIndex(index);
  };

  const closeLightbox = () => {
    setActiveIndex(null);
  };

  const showPrev = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === 0 ? galleryItems.length - 1 : prev - 1
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setActiveIndex((prev) =>
      prev === galleryItems.length - 1 ? 0 : prev + 1
    );
  };

  const activeItem =
    activeIndex !== null ? galleryItems[activeIndex] : null;

  return (
    <>
      <section className="about-section gallery-section">
        <h2 className="section-title">Photo gallery</h2>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <button
              key={item.id}
              className="gallery-tile"
              onClick={() => openLightbox(index)}
            >
              <img src={item.src} alt={item.alt} />
              <div className="gallery-tile-overlay">
                <span>View</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {activeItem && (
        <div className="lightbox-backdrop" onClick={closeLightbox}>
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-image-wrap">
              <img src={activeItem.src} alt={activeItem.alt} />
              <button
                className="lightbox-btn lightbox-prev"
                onClick={showPrev}
              >
                ‹
              </button>
              <button
                className="lightbox-btn lightbox-next"
                onClick={showNext}
              >
                ›
              </button>
              <button
                className="lightbox-btn lightbox-close"
                onClick={closeLightbox}
              >
                ✕
              </button>
            </div>
            <p className="lightbox-caption">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </>
  );
}

export default Gallery;
