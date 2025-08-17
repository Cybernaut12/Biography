import React from 'react';
import { Link } from 'react-router-dom';
import salam from '../data/salam.json';
import BackToTop from "../components/BackToTop";


const Biography = () => {
  const data = salam;
  const {biography} = salam;

  return (
    <>
      <div className="py-5 bg-light-custom">
        <div className="container py-4">

          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-3 fw-bold text-main-custom mb-4">
              The Biography of Doctor {data.fullName}
            </h1>
            <p className="fs-5 text-muted-custom">
              The remarkable journey of a Teacher, Scientist and Researcher
            </p>
          </div>

          {/* Quick Navigation Cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-4">
              <Link
                to="/contributions"
                className="card h-100 card-hover border-0 shadow-sm text-decoration-none"
              >
                <div className="card-body p-4">
                  <i className="bi bi-journal-text text-primary mb-3" style={{ fontSize: '2rem' }}></i>
                  <h5 className="card-title fw-bold text-main-custom mb-3">Achievements</h5>
                  <p className="card-text text-muted-custom mb-3">
                    Discover his groundbreaking work and scientific contributions
                  </p>
                  <div className="d-flex align-items-center text-primary fw-medium">
                    <span>Check Out</span>
                    <i className="bi bi-arrow-right ms-2"></i>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link
                to="/works"
                className="card h-100 card-hover border-0 shadow-sm text-decoration-none"
              >
                <div className="card-body p-4">
                  <i className="bi bi-flask text-success mb-3" style={{ fontSize: '2rem' }}></i>
                  <h5 className="card-title fw-bold text-main-custom mb-3">Scientific Works</h5>
                  <p className="card-text text-muted-custom mb-3">
                    Published research, theories, and significant contributions to theoretical physics
                  </p>
                  <div className="d-flex align-items-center text-success fw-medium">
                    <span>Explore</span>
                    <i className="bi bi-arrow-right ms-2"></i>
                  </div>
                </div>
              </Link>
            </div>

            <div className="col-md-4">
              <Link
                to="/awards"
                className="card h-100 card-hover border-0 shadow-sm text-decoration-none"
              >
                <div className="card-body p-4">
                  <i className="bi bi-trophy text-warning mb-3" style={{ fontSize: '2rem' }}></i>
                  <h5 className="card-title fw-bold text-main-custom mb-3">Awards & Honors</h5>
                  <p className="card-text text-muted-custom mb-3">
                    Nobel Prize and other prestigious recognitions
                  </p>
                  <div className="d-flex align-items-center text-warning fw-medium">
                    <span>View Awards</span>
                    <i className="bi bi-arrow-right ms-2"></i>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* Biography Content */}
          <div className="card border-0 shadow-lg mb-5">
            <div className="card-body p-5">

              <h3 className="h2 fw-bold text-main-custom mb-4">Early Life and Education</h3>
              <p className="text-muted-custom lh-lg">{biography.Education}</p>

              <h3 className="h2 fw-bold text-main-custom mb-4">Return to Pakistan and Challenges</h3>
              <p className="text-muted-custom lh-lg">
               {biography['Return to Pakistan']}
              </p>

              <h3 className="h2 fw-bold text-main-custom mb-4">Scientific Career and Achievements</h3>
              <p className="text-muted-custom lh-lg">
                {biography['Scientific Career and Achievements']}
              </p>
              <ul className="text-muted-custom mb-4">
                <li>Weak neutral currents (confirmed 1973)</li>
                <li>Existence of the Higgs boson (discovered 2012)</li>
              </ul>

              <h3 className="h2 fw-bold text-main-custom mb-4">Contributions to Global Science</h3>
              <p className="text-muted-custom lh-lg">
               {biography['Contributions to Global Science']}
              </p>

              <h3 className="h2 fw-bold  mb-4">Faith and Legacy</h3>
              <p className="text-muted-custom lh-lg">
                {biography['Faith and Legacy']}
              </p>
              <blockquote className="blockquote text-center text-secondary">
                "The creation of physical laws is a manifestation of Divine Mercy."
                <footer className="blockquote-footer mt-2">Nobel Banquet Speech, 1979</footer>
              </blockquote>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <p className="text-muted-custom mb-4">
              Explore the detailed sections to learn more about his life and contributions
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
              <Link to="/contributions" className="btn btn-outline-primary btn-lg px-4 py-3 fw-semibold">
                Check Out Achievements
              </Link>
              <Link to="/gallery" className="btn btn-outline-success btn-lg px-4 py-3 fw-semibold">
                Explore Gallery
              </Link>
              <Link to="/awards" className="btn btn-outline-warning btn-lg px-4 py-3 fw-semibold">
                View Awards & Honors
              </Link>
            </div>
          </div>
        </div>
      </div>
      <BackToTop />
    </>
  );
}

export default Biography;
