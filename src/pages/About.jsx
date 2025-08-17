import React from 'react';
import BackToTop from '../components/BackToTop';
import salamData from '../data/salam.json';

const About = () => {
  const { aboutWebsite } = salamData;
  const { technologies, features, purpose, mission } = aboutWebsite;

  return (
    <>
      <div className="py-5 bg-light-custom">
        <div className="container py-4">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-3 fw-bold text-main-custom mb-4">
              About This Website
            </h1>
            <p className="fs-5 text-muted-custom mx-auto" style={{ maxWidth: '800px' }}>
              Learn about the purpose, technology, and development behind Dr. Abdus Salam's comprehensive biography website.
            </p>
          </div>

          {/* Purpose Section */}
          <div className="card border-0 shadow-lg mb-5">
            <div className="card-body p-5">
              <h2 className="h3 fw-bold text-main-custom mb-4">Purpose & Mission</h2>
              <div className="lh-lg">
                <p className="text-muted-custom mb-4">
                  {purpose} Our mission is to:
                </p>
                <ul className="text-muted-custom mb-4">
                  {mission.map((item, index) => (
                    <li key={index} className="mb-2">{item}</li>
                  ))}
                </ul>
                <p className="text-muted-custom">
                  Through carefully curated content, interactive features, and a user-friendly design, this platform 
                  offers visitors an immersive experience into the world of theoretical physics and Dr. Salam's 
                  extraordinary contributions to science.
                </p>
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="mb-5">
            <h2 className="h3 fw-bold text-main-custom mb-4 text-center">Key Features</h2>
            <div className="row g-4">
              {features.map((feature, index) => (
                <div key={index} className="col-md-6">
                  <div className="card h-100 border-0 shadow-sm card-hover">
                    <div className="card-body p-4">
                      <div className="d-flex align-items-center mb-3">
                        <i className={`bi bi-${feature.icon} text-accent-custom me-3`} style={{ fontSize: '2rem' }}></i>
                        <h5 className="card-title fw-bold text-main-custom mb-0">{feature.title}</h5>
                      </div>
                      <p className="card-text text-muted-custom">{feature.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies Section */}
          <div className="card border-0 shadow-lg mb-5">
            <div className="card-body p-5">
              <h2 className="h3 fw-bold text-main-custom mb-4">Technologies Used</h2>
              <p className="text-muted-custom mb-4">
                This website is built using modern web development technologies to ensure optimal performance, 
                maintainability, and user experience:
              </p>
              <div className="row g-3">
                {technologies.map((tech, index) => (
                  <div key={index} className="col-md-6">
                    <div className="border rounded p-3 h-100 card-hover">
                      <h6 className="fw-bold text-main-custom mb-2">{tech.name}</h6>
                      <p className="text-muted-custom small mb-0">{tech.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Development Info */}
          <div className="card border-0 shadow-lg hero-gradient text-white mb-5">
            <div className="card-body p-5 text-center">
              <h2 className="h3 fw-bold mb-4">Development Details</h2>
              <div className="row g-4">
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">7</div>
                  <div className="text-white-75">Pages Created</div>
                </div>
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">100%</div>
                  <div className="text-white-75">Responsive Design</div>
                </div>
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">Bootstrap</div>
                  <div className="text-white-75">CSS Framework</div>
                </div>
                <div className="col-md-3 text-center">
                  <div className="display-4 fw-bold mb-2">2024</div>
                  <div className="text-white-75">Year Developed</div>
                </div>
              </div>
            </div>
          </div>

          {/* Credits Section */}
          <div className="card border-0 shadow-lg">
            <div className="card-body p-5">
              <h2 className="h3 fw-bold text-main-custom mb-4">Credits & Acknowledgments</h2>
              <div className="lh-lg">
                <p className="text-muted-custom mb-4">
                  This website was developed with dedication to creating a professional and engaging platform 
                  that honors Dr. Abdus Salam's contributions to theoretical physics and his legacy as a Nobel Prize winner.
                </p>
                <div className="border-top pt-4 mt-4">
                  <h5 className="fw-bold text-main-custom mb-3">Special Thanks</h5>
                  <ul className="text-muted-custom">
                    <li className="mb-1">Pexels for providing high-quality stock photography</li>
                    <li className="mb-1">Bootstrap Icons for beautiful and consistent iconography</li>
                    <li className="mb-1">The open-source community for amazing development tools</li>
                    <li className="mb-1">ICTP and Imperial College for archival content and inspiration</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="text-center mt-5">
            <p className="text-muted-custom">
              For questions, updates, or suggestions about this website, please contact:
            </p>
            <p className="text-accent-custom fw-medium mt-2">
              webmaster@abdussalam.com
            </p>
          </div>
        </div>
        {/* Back to Top Button */}
        <BackToTop />
      </div>
    </>
  );
};

export default About;
