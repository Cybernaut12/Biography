import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import data from '../data/salam.json';

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();
  
    const navItems = [
      { name: 'Home', path: '/', icon: 'house' },
      { name: 'About', path: '/about', icon: 'person' },
      { name: 'Biography', path: '/biography', icon: 'book' },
      { name: 'Gallery', path: '/gallery', icon: 'camera' },
      { name: "Timeline", path: "/timeline", icon: "clock-history" },
    ];
  
    const isActive = (path) => location.pathname === path;

  return (
      <nav className={`navbar navbar-expand-lg fixed-top shadow-lg ${isDark ? 'bg-dark' : 'bg-primary-custom'}`} style={{ backdropFilter: 'blur(10px)' }}>
        <div className="container">
          {/* Logo + Name */}
        <Link to="/" className="navbar-brand d-flex align-items-center text-white">
          <div
            className="d-flex align-items-center justify-content-center me-2"
            style={{
              width: "40px",
              height: "40px",
              background: "linear-gradient(45deg, #F5A623, #19A2A3)",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <img
              src={data.image}
              alt="logo"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <span className="fs-5 fw-bold">{data.fullName}</span>
        </Link>

          <div className="d-flex align-items-center d-lg-none">
            <button
              onClick={toggleTheme}
              className="btn btn-link text-white me-2 p-2"
              style={{ textDecoration: 'none' }}
            >
              <i className={`bi ${isDark ? 'bi-sun' : 'bi-moon'}`} style={{ fontSize: '1.2rem' }}></i>
            </button>
            <button
              className="navbar-toggler border-0 text-white"
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className={`bi ${isMenuOpen ? 'bi-x' : 'bi-list'}`} style={{ fontSize: '1.5rem' }}></i>
            </button>
          </div>

          <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
            <div className="d-lg-flex d-none ms-auto">
            </div>
            <ul className="navbar-nav ms-auto me-3 gap-3">
              {navItems.map((item) => (
                <li key={item.name} className="nav-item">
                  <Link
                    to={item.path}
                    className={`nav-link d-flex align-items-center px-4 py-2 rounded ${
                      isActive(item.path)
                        ? 'text-secondary-custom bg-white bg-opacity-10'
                        : 'text-white'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                    style={{ 
                      transition: 'all 0.2s ease',
                      textDecoration: 'none'
                    }}
                  >
                    <i className={`bi bi-${item.icon} me-2`}></i>
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <button
              onClick={toggleTheme}
              className="btn btn-link text-white d-none d-lg-block p-2"
              style={{ textDecoration: 'none' }}
            >
              <i className={`bi ${isDark ? 'bi-sun' : 'bi-moon'}`} style={{ fontSize: '1.2rem' }}></i>
            </button>
          </div>
        </div>
      </nav>

  );
}

export default NavBar;