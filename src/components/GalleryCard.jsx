import React, { useState } from "react";
import aaoS from "../assets/aao-S.jpg";
import aazL from "../assets/aaz-L.jpg";
import abdS from "../assets/abd-S.jpg";
import abcS from "../assets/abc-S.jpg";
import selfie from "../assets/selfie.jpg";
import queen from "../assets/queen.jpg";
import newsRead from "../assets/news-read.webp";

const GalleryCard = ({ selectedCategory, setSelectedCategory }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const imageData = [
    { id: 1, image: aaoS, title: "AAO Small", description: "Dr Abdus Salam after his matriculation, a small image capturing his early academic journey.", category: "Early Life" },
    { id: 2, image: aazL, title: "AAZ Large", description: "Dr Abdus Salam's Nobel prize award image.", category: "Awards" },
    { id: 3, image: abdS, title: "ABD Small", description: "Receiving Nobel Prize in Physics.", category: "Awards" },
    { id: 4, image: abcS, title: "ABC Small", description: "At Nobel Prize ceremony.", category: "Ceremonies" },
    { id: 5, image: selfie, title: "Selfie", description: "A personal moment captured.", category: "Personal" },
    { id: 6, image: queen, title: "Queen", description: "With Queen Silvia of Sweden.", category: "Ceremonies" },
    { id: 7, image: newsRead, title: "News Reading", description: "Reading the news.", category: "Personal" },
  ];

  const categories = ["All", ...new Set(imageData.map(img => img.category))];
  const filteredImages =
    selectedCategory === "All"
      ? imageData
      : imageData.filter(img => img.category === selectedCategory);

  return (
    <>
      {/* Category Filter */}
      <div className="mb-5 text-center">
        <div className="d-flex flex-wrap justify-content-center gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`btn ${
                selectedCategory === category
                  ? "btn-dark text-white"
                  : "btn-outline-secondary"
              } px-4 py-2`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Image Grid */}
      <div className="row g-4">
        {filteredImages.map((item, index) => (
          <div key={item.id} className="col-sm-6 col-lg-4 col-xl-3">
            <div
              className="card border-0 shadow-sm card-hover h-100"
              style={{ cursor: "pointer" }}
              onClick={() => setLightboxIndex(index)}
            >
              <div className="position-relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="card-img-top"
                  style={{
                    height: "250px",
                    objectFit: "cover",
                    transition: "transform 0.3s ease",
                  }}
                  onMouseEnter={(e) =>
                    (e.target.style.transform = "scale(1.05)")
                  }
                  onMouseLeave={(e) =>
                    (e.target.style.transform = "scale(1)")
                  }
                />
                <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-end p-3"
                  style={{
                    background: "linear-gradient(transparent, rgba(0,0,0,0.7))",
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                  }}
                  onMouseEnter={(e) => (e.target.style.opacity = 1)}
                  onMouseLeave={(e) => (e.target.style.opacity = 0)}
                >
                  <div className="text-white">
                    <h6 className="fw-semibold mb-1">{item.title}</h6>
                    <p className="small mb-0 text-truncate">{item.description}</p>
                  </div>
                </div>
                <div className="position-absolute top-0 end-0 m-2">
                  <span className="badge bg-dark bg-opacity-75 text-white small">
                    {item.category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-4"
          style={{ backgroundColor: "rgba(0,0,0,0.9)", zIndex: 1050 }}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="position-relative"
            style={{ maxWidth: "90vw", maxHeight: "90vh" }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
              className="btn btn-light position-absolute top-0 end-0 m-3"
            >
              ✕
            </button>
            <img
              src={filteredImages[lightboxIndex].image}
              alt={filteredImages[lightboxIndex].title}
              className="img-fluid rounded"
              style={{ maxHeight: "80vh" }}
              onClick={(e) => e.stopPropagation()}
            />
            <div
              className="position-absolute bottom-0 start-0 end-0 text-white p-4 rounded-bottom"
              style={{ backgroundColor: "rgba(0,0,0,0.7)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <h5 className="fw-bold mb-2">
                {filteredImages[lightboxIndex].title}
              </h5>
              <p className="mb-0">
                {filteredImages[lightboxIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GalleryCard;
