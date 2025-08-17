import React, { useState } from 'react';
import BackToTop from '../components/BackToTop';
import salamData from '../data/salam.json';

const Works = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { works } = salamData;

  const categories = ['All', ...new Set(works.map(work => work.category))];
  const filteredWorks = selectedCategory === 'All' ? works : works.filter(work => work.category === selectedCategory);

  const getTypeColor = (type) => {
    switch (type) {
      case 'Research Paper':
        return 'bg-primary text-white';
      case 'Book':
        return 'bg-success text-white';
      case 'Review Article':
        return 'bg-info text-white';
      case 'Conference Paper':
        return 'bg-warning text-dark';
      default:
        return 'bg-secondary text-white';
    }
  };

  return (
    <div className="py-5 bg-light-custom">
      <div className="container py-4">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-3 fw-bold text-main-custom mb-4">
            Scientific Works
          </h1>
          <p className="fs-5 text-muted-custom mx-auto" style={{ maxWidth: '800px' }}>
            A comprehensive collection of published research, books, and contributions to theoretical physics 
            spanning over four decades of groundbreaking work.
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
                    ? 'btn-accent-custom'
                    : 'btn-outline-secondary'
                } px-4 py-2`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Works Grid */}
        <div className="row g-4 mb-5">
          {filteredWorks.map((work, index) => (
            <div key={index} className="col-md-6">
              <div className="card h-100 border-0 shadow-sm card-hover">
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-journal-text text-accent-custom me-2" style={{ fontSize: '1.5rem' }}></i>
                      <span className={`badge ${getTypeColor(work.type)} small`}>
                        {work.type}
                      </span>
                    </div>
                    <div className="d-flex align-items-center text-muted-custom small">
                      <i className="bi bi-calendar me-1"></i>
                      {work.year}
                    </div>
                  </div>

                  <h5 className="card-title fw-bold text-main-custom mb-3">
                    {work.title}
                  </h5>

                  <p className="text-muted-custom small fw-medium mb-3">
                    Published in: {work.journal}
                  </p>

                  <p className="card-text text-muted-custom small mb-4 lh-base">
                    {work.description}
                  </p>

                  {work.collaborators.length > 0 && (
                    <div className="mb-4">
                      <div className="d-flex align-items-center text-muted-custom small mb-2">
                        <i className="bi bi-people me-1"></i>
                        <span className="fw-medium">Collaborators:</span>
                      </div>
                      <div className="d-flex flex-wrap gap-1">
                        {work.collaborators.map((collaborator, idx) => (
                          <span
                            key={idx}
                            className="badge bg-light text-dark border small"
                          >
                            {collaborator}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="d-flex gap-2 pt-3 border-top">
                    <button className="btn btn-sm btn-outline-accent-custom d-flex align-items-center">
                      <i className="bi bi-eye me-1"></i>
                      <span>View</span>
                    </button>
                    <button className="btn btn-sm btn-outline-secondary-custom d-flex align-items-center">
                      <i className="bi bi-download me-1"></i>
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Publications Summary */}
        <div className="card border-0 shadow-lg hero-gradient text-white">
          <div className="card-body p-5 text-center">
            <h2 className="h3 fw-bold mb-4">Publication Impact</h2>
            <div className="row g-4">
              <div className="col-md-3 text-center">
                <div className="display-4 fw-bold mb-2">{works.length}+</div>
                <div className="text-white-75">Major Publications</div>
              </div>
              <div className="col-md-3 text-center">
                <div className="display-4 fw-bold mb-2">5,000+</div>
                <div className="text-white-75">Citations</div>
              </div>
              <div className="col-md-3 text-center">
                <div className="display-4 fw-bold mb-2">50+</div>
                <div className="text-white-75">Collaborators</div>
              </div>
              <div className="col-md-3 text-center">
                <div className="display-4 fw-bold mb-2">40+</div>
                <div className="text-white-75">Years Active</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
    </div>
  );
};

export default Works;