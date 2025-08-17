import React, { useState } from "react";
import BackToTop from "../components/BackToTop";
import GalleryCard from "../components/GalleryCard";

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  return (
    <>
      <section className="bg-light-custom" style={{ paddingTop: "5rem", paddingBottom: "5rem" }}>
        <div className="container">
          {/* Heading */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-main-custom mb-3">Photo Gallery</h1>
            <p className="fs-5 text-muted-custom mx-auto" style={{ maxWidth: "800px" }}>
              A visual journey through Dr. Abdus Salam's career highlights,
              research achievements, and memorable moments from conferences,
              ceremonies, and collaborative work with the global scientific community.
            </p>
          </div>

          {/* Gallery Card Grid */}
          <GalleryCard
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        </div>
      </section>
      <BackToTop />
    </>
  );
};

export default Gallery;
