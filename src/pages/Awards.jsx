import React from 'react';
import BackToTop from '../components/BackToTop';
import salamData from '../data/salam.json';

const Awards = () => {
  const { awards } = salamData;

  const categories = [...new Set(awards.map(award => award.category))];

  const getIconClass = (icon) => {
    const iconMap = {
      trophy: 'bi-trophy',
      award: 'bi-award',
      medal: 'bi-medal',
      star: 'bi-star',
      flag: 'bi-flag',
      gem: 'bi-gem'
    };
    return iconMap[icon] || 'bi-award';
  };

  return (
    <div className="py-5 bg-light-custom">
      <div className="container py-4">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-3 fw-bold text-main-custom mb-4">
            Awards & Honors
          </h1>
          <p className="fs-5 text-muted-custom mx-auto" style={{ maxWidth: '800px' }}>
            A comprehensive collection of recognitions, accolades, and honors received throughout 
            Dr. Salam's distinguished career in theoretical physics and scientific leadership.
          </p>
        </div>

        {/* Awards by Category */}
        <div className="mb-5">
          {categories.map((category) => (
            <div key={category} className="mb-5">
              <h2 className="h3 fw-bold text-main-custom mb-4 pb-2 border-bottom border-secondary-custom border-2">
                {category}
              </h2>
              <div className="row g-4">
                {awards
                  .filter(award => award.category === category)
                  .map((award, index) => (
                    <div key={index} className="col-md-6 col-lg-4">
                      <div className="card h-100 border-0 shadow-sm card-hover border-start border-secondary-custom border-4">
                        <div className="card-body p-4">
                          <div className="d-flex align-items-center mb-3">
                            <i className={`bi ${getIconClass(award.icon)} text-secondary-custom me-3`} 
                               style={{ fontSize: '2rem' }}></i>
                            <span className="badge bg-accent-custom text-white">
                              {award.year}
                            </span>
                          </div>
                          <h5 className="card-title fw-bold text-main-custom mb-3">
                            {award.title}
                          </h5>
                          <p className="text-muted-custom small fw-medium mb-3">
                            {award.organization}
                          </p>
                          <p className="card-text text-muted-custom small lh-base">
                            {award.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>

        {/* Recognition Summary */}
        <div className="card border-0 shadow-lg hero-gradient text-white">
          <div className="card-body p-5 text-center">
            <h2 className="h3 fw-bold mb-4">Recognition Summary</h2>
            <div className="row g-4">
              <div className="col-md-4 text-center">
                <div className="display-4 fw-bold mb-2">{awards.length}+</div>
                <div className="text-white-75">Total Awards</div>
              </div>
              <div className="col-md-4 text-center">
                <div className="display-4 fw-bold mb-2">20+</div>
                <div className="text-white-75">Years Recognized</div>
              </div>
              <div className="col-md-4 text-center">
                <div className="display-4 fw-bold mb-2">1st</div>
                <div className="text-white-75">Pakistani Nobel Laureate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
    </div>
  );
};

export default Awards;