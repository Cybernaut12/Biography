import salam from "../data/salam.json";
import { useState, useMemo } from "react";
import BackToTop from "../components/BackToTop";

const Contributions = () => {
  const data = salam;
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Categories
  const categories = useMemo(
    () => ["All", ...new Set(data.honors.map((c) => c.category))],
    [data.honors]
  );

  // Filtered contributions
  const filteredContributions = useMemo(
    () =>
      selectedCategory === "All"
        ? data.honors
        : data.honors.filter((honor) => honor.category === selectedCategory),
    [data.honors, selectedCategory]
  );

  // Bootstrap badge colors
  const getCategoryColor = (category) => {
    const colors = {
      "Recognition": "bg-warning text-dark",
      "Scientific Contribution": "bg-primary text-white",
      "Institution Building": "bg-success text-white",
      "Science Policy": "bg-info text-white",
      "Science Advocacy": "bg-secondary text-white",
      "Science & Society": "bg-danger text-white",
      "Government Service": "bg-dark text-white",
      "Science Diplomacy": "bg-primary text-white",
      "Philosophy": "bg-warning text-dark",
      "Theoretical Physics": "bg-success text-white",
      "Particle Physics": "bg-info text-white",
      "Scientific Philosophy": "bg-secondary text-white"
    };
    return colors[category] || "bg-light text-dark";
  };

  // Bootstrap icons
  const getCategoryIcon = (category) => {
    const icons = {
      "Recognition": "trophy",
      "Scientific Contribution": "lightbulb",
      "Institution Building": "building",
      "Science Policy": "clipboard-data",
      "Science Advocacy": "megaphone",
      "Science & Society": "people",
      "Government Service": "flag",
      "Science Diplomacy": "globe",
      "Philosophy": "book",
      "Theoretical Physics": "calculator",
      "Particle Physics": "atom",
      "Scientific Philosophy": "mortarboard"
    };
    return icons[category] || "star";
  };

  return (
    <>
      <div className="py-5 bg-light-custom">
        <div className="container py-4">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-3 fw-bold text-main-custom mb-4">
              Doctor Abdus Salam's Contributions
            </h1>
            <p className="fs-5 text-muted-custom mx-auto" style={{ maxWidth: "800px" }}>
              Explore Dr. Salam's groundbreaking contributions to theoretical physics, 
              science education, and his lasting impact on global scientific collaboration 
              and development.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-5">
            <div className="d-flex flex-wrap justify-content-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`btn ${
                    selectedCategory === category
                      ? "btn-accent-custom"
                      : "btn-outline-secondary"
                  } px-4 py-2 small`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Contributions Grid */}
          <div className="row g-4 mb-5">
            {filteredContributions.map((honor, index) => (
              <div key={index} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm card-hover">
                  <div className="card-body p-4">
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div className="d-flex align-items-center">
                        <i
                          className={`bi bi-${getCategoryIcon(honor.category)} text-accent-custom me-2`}
                          style={{ fontSize: "1.5rem" }}
                        ></i>
                        <span className={`badge ${getCategoryColor(honor.category)} small`}>
                          {honor.category}
                        </span>
                      </div>
                      {honor.year && (
                        <div className="d-flex align-items-center text-muted-custom small">
                          <i className="bi bi-calendar me-1"></i>
                          {honor.year}
                        </div>
                      )}
                    </div>

                    <h5 className="card-title fw-bold text-main-custom mb-3 lh-base">
                      {honor.title}
                    </h5>

                    <p className="card-text text-muted-custom small lh-base">
                      {honor.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="card border-0 shadow-lg hero-gradient text-white">
            <div className="card-body p-5 text-center">
              <h2 className="h3 fw-bold mb-4">Impact Overview</h2>
              <div className="row g-4">
                <div className="col-md-3">
                  <div className="display-4 fw-bold mb-2">{data.honors.length}+</div>
                  <div className="text-white-75">Major Contributions</div>
                </div>
                <div className="col-md-3">
                  <div className="display-4 fw-bold mb-2">{categories.length - 1}</div>
                  <div className="text-white-75">Impact Areas</div>
                </div>
                <div className="col-md-3">
                  <div className="display-4 fw-bold mb-2">1st</div>
                  <div className="text-white-75">Muslim Nobel Laureate</div>
                </div>
                <div className="col-md-3">
                  <div className="display-4 fw-bold mb-2">∞</div>
                  <div className="text-white-75">Global Legacy</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
    </>
  );
};

export default Contributions;
