import React, { useState } from 'react';
import { Link, useLocation, Outlet } from 'react-router-dom';
import { useTheme } from './ThemeContext';
import NavBar from './NavBar';
import Footer from './Footer';
import GeolocationTicker from "../components/GeolocationTicker"; 

const Layout = () => {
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
    <div className={`min-vh-100 ${isDark ? 'dark-theme' : ''}`} style={{ backgroundColor: isDark ? '#1a1a1a' : '#F9FAFB' }}>
      {/* Navigation Bar */}
      <NavBar />
      {/* Main Content */}
      <main style={{ paddingTop: '65px' }}>
        <Outlet />
      </main>
      <GeolocationTicker />
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;