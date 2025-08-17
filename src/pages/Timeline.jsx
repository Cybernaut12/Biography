import React from 'react';
import BackToTop from '../components/BackToTop';
import salamData from '../data/salam.json';

const Timeline = () => {
  const { timeline: timelineEvents } = salamData;

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Recognition':
        return '#F5A623';
      case 'Academic':
        return '#19A2A3';
      case 'Research':
        return '#0A1F44';
      case 'Leadership':
        return '#F5A623';
      case 'Education':
        return '#19A2A3';
      case 'Life Event':
        return '#0A1F44';
      default:
        return '#6B7280';
    }
  };

  const getIconClass = (icon) => {
    const iconMap = {
      trophy: 'bi-trophy',
      award: 'bi-award',
      book: 'bi-book',
      mortarboard: 'bi-mortarboard',
      building: 'bi-building',
      star: 'bi-star',
      heart: 'bi-heart'
    };
    return iconMap[icon] || 'bi-circle';
  };

  return (
    <>
      <div className="py-5 bg-light-custom">
        <div className="container py-4">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-3 fw-bold text-main-custom mb-4" 
                style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Career Timeline
            </h1>
            <p className="fs-5 text-muted-custom mx-auto" style={{ maxWidth: '800px' }}>
              A chronological journey through the key milestones, achievements, and turning points 
              that shaped Dr. Salam's extraordinary life and career in theoretical physics.
            </p>
          </div>

          {/* Timeline */}
          <div className="position-relative mb-5">
            {/* Timeline Line */}
            <div className="timeline-line d-none d-md-block"></div>

            {/* Timeline Events */}
            <div className="row g-5">
              {timelineEvents.map((event, index) => {
                const isEven = index % 2 === 0;

                return (
                  <div key={index} className="col-12">
                    <div className={`row align-items-center ${isEven ? '' : 'flex-row-reverse'}`}>
                      {/* Content */}
                      <div className="col-md-5">
                        <div className="card border-0 shadow-sm card-hover">
                          <div className="card-body p-4">
                            <div className="d-flex align-items-center mb-3">
                              <span 
                                className="rounded-circle me-2" 
                                style={{ 
                                  width: '12px', 
                                  height: '12px', 
                                  backgroundColor: getCategoryColor(event.category) 
                                }}
                              ></span>
                              <span className="badge bg-light text-dark border small text-uppercase fw-medium">
                                {event.category}
                              </span>
                            </div>
                            <h5 className="card-title fw-bold text-main-custom mb-3">
                              {event.title}
                            </h5>
                            <p className="card-text text-muted-custom small lh-base">
                              {event.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Timeline Node */}
                      <div className="col-md-2 d-none d-md-flex justify-content-center">
                        <div className="timeline-node">
                          <i 
                            className={`bi ${getIconClass(event.icon)} text-accent-custom`}
                            style={{ fontSize: '1.5rem' }}
                          ></i>
                        </div>
                      </div>

                      {/* Year */}
                      <div className="col-md-5">
                        <div className={`${isEven ? 'text-md-start' : 'text-md-end'} text-center`}>
                          <span className="display-4 fw-bold text-main-custom">
                            {event.year}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline Summary */}
          <div className="card border-0 shadow-lg hero-gradient text-white">
            <div className="card-body p-5 text-center">
              <h2 className="h3 fw-bold mb-4">Life Highlights</h2>
              <div className="row g-4">
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">70</div>
                  <div className="text-white-75">Years of Life</div>
                </div>
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">40+</div>
                  <div className="text-white-75">Years in Physics</div>
                </div>
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">1st</div>
                  <div className="text-white-75">Pakistani Nobel Laureate</div>
                </div>
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">∞</div>
                  <div className="text-white-75">Legacy Impact</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Back to Top */}
        <BackToTop />
      </div>
    </>
  );
};

export default Timeline;
