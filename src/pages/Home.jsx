import React from "react";
import { Link } from "react-router-dom";
import salam from "../data/salam.json";
import BackToTop from "../components/BackToTop";
import Ticker from "../components/Ticker";
import { Award, BookOpen, Users } from "lucide-react";

const Home = () => {
  const data = salam;

  return (
    <>
      {/* Hero Section */}
      <section
        className="hero-gradient text-white position-relative d-flex align-items-center justify-content-center mb-0 pb-0"
        style={{ height: "100vh" }}
      >
        {/* Overlay */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
        ></div>

        {/* Background image */}
        <div
          className="position-absolute top-0 start-0 w-100 h-100"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: "0.2",
          }}
        ></div>

        {/* Content */}
        <div className="position-relative text-center container">
          <h1
            className="display-1 fw-bold mb-4"
            style={{
              background: "linear-gradient(45deg, white, #e3f2fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {data.fullName}
          </h1>
          <p className="fs-3 mb-5 text-white-75">
            {data.academicCareer[0].position} • {data.honors[0].title} •{" "}
            {data.awards[0].name}
          </p>
          <Link
            to="/biography"
            className="btn btn-accent-custom btn-lg px-5 py-3 d-inline-flex align-items-center"
            style={{ 
              transition: 'all 0.3s ease',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            <span className="me-2">Explore Biography</span>
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

      {/* Quote Ticker */}
      <Ticker />

      {/* Introduction Section */}
      <section className="py-5 bg-light-custom">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="display-4 fw-bold text-main-custom mb-4">
              Welcome to the World of {data.fullName}
            </h2>
            <p
              className="fs-5 text-muted-custom mx-auto"
              style={{ maxWidth: "800px" }}
            >
              Discover the extraordinary life of Pakistan's first Nobel Laureate
              - a brilliant theoretical physicist, passionate science advocate,
              and devout Muslim whose groundbreaking work transformed modern
              physics while bridging the divide between science and faith.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 text-center card-hover border-0 shadow-sm">
                <div className="card-body p-4">
                  <Award className="text-secondary-custom mb-3" size={48} />
                  <h5 className="card-title fw-bold text-main-custom mb-3">
                    Award-Winning Research
                  </h5>
                  <p className="card-text text-muted-custom">
                    Recognized globally for groundbreaking contributions to
                    scientific advancement and innovation.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center card-hover border-0 shadow-sm">
                <div className="card-body p-4">
                  <BookOpen className="text-accent-custom mb-3" size={48} />
                  <h5 className="card-title fw-bold text-main-custom mb-3">
                    Contributions
                  </h5>
                  <p className="card-text text-muted-custom">
                    {data.fullName}'s pioneering work in theoretical physics
                    reshaped our understanding of the universe. His Nobel
                    Prize-winning electroweak unification theory bridged two
                    fundamental forces of nature.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 text-center card-hover border-0 shadow-sm">
                <div className="card-body p-4">
                  <Users className="text-accent-custom mb-3" size={48} />
                  <h5 className="card-title fw-bold text-main-custom mb-3">
                    A Legacy That Lives On
                  </h5>
                  <p className="card-text text-muted-custom">
                    Discover how {data.fullName}'s vision continues to inspire
                    scientists worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="hero-gradient py-5">
        <div className="container text-center py-4">
          <h2 className="display-4 fw-bold text-white mb-4">
            Ready to learn more?
          </h2>
          <p className="fs-5 text-white-75 mb-5">
            Explore the complete Biography, Achievements and scientific
            contributions that define {data.fullName}'s legacy.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Link
              to="/biography"
              className="btn btn-light btn-lg px-4 py-3 text-primary-custom fw-semibold"
              style={{ textDecoration: "none" }}
            >
              Explore Biography page
            </Link>
            <Link
              to="/gallery"
              className="btn btn-outline-light btn-lg px-4 py-3 fw-semibold"
              style={{ textDecoration: "none" }}
            >
              Explore Gallery page
            </Link>
          </div>
        </div>
      </section>
      <BackToTop />
    </>
  );
};

export default Home;
