import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import VisitorCounter from './VisitorCounter';

const Footer = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { isDark, toggleTheme } = useTheme();
    const location = useLocation();
  
    const navItems = [
      { name: 'Home', path: '/', icon: 'house' },
      { name: 'About', path: '/about', icon: 'person' },
      { name: 'Biography', path: '/biography', icon: 'book' },
      { name: 'Gallery', path: '/gallery', icon: 'camera' },
    ];
  
    const isActive = (path) => location.pathname === path;

  return (
     <footer className={`text-white py-5 ${isDark ? 'bg-dark' : 'bg-primary-custom'}`}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-4">
              <h5 className="fw-bold mb-3">Dr. Abdus Salam</h5>
              <p className="text-white-50">
                Dedicated to sharing the legacy and inspiring excellence in scientific research and innovation.
              </p>
            </div>
            <div className="col-md-4">
              <h6 className="fw-semibold mb-3">Quick Links</h6>
              <div className="d-flex flex-column gap-2">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="text-white-50 text-decoration-none"
                    style={{ transition: 'color 0.2s ease' }}
                    onMouseEnter={(e) => e.target.style.color = 'white'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="col-md-4">
              <h6 className="fw-semibold mb-3">Legacy</h6>
              <div className="text-white-50">
                <p className="mb-2">Nobel Prize in Physics (1979)</p>
                <p className="mb-2">Theoretical Physicist</p>
                <div className="d-flex gap-3 mt-3">
                  <a href="#" className="text-white-50" style={{ transition: 'color 0.2s ease' }}
                     onMouseEnter={(e) => e.target.style.color = 'white'}
                     onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                    <i className="bi bi-wikipedia"></i>
                  </a>
                  <a href="#" className="text-white-50" style={{ transition: 'color 0.2s ease' }}
                     onMouseEnter={(e) => e.target.style.color = 'white'}
                     onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                    <i className="bi bi-journal-text"></i>
                  </a>
                  <a href="#" className="text-white-50" style={{ transition: 'color 0.2s ease' }}
                     onMouseEnter={(e) => e.target.style.color = 'white'}
                     onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}>
                    <i className="bi bi-mortarboard"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <hr className="my-4 border-white-50" />
          <div className="text-center text-white-50">
            <p className="mb-0">&copy; 2024 Dr. Abdus Salam Biography. All rights reserved.</p>
            <VisitorCounter />
          </div>
        </div>
      </footer>
  );
}

export default Footer;
