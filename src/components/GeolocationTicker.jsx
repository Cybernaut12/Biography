import React, { useState, useEffect } from 'react';
import { useTheme } from './ThemeContext';
import '../styles/GeolocationTicker.css'; // Assuming you have a CSS file for styling

const GeolocationTicker = () => {
  const { isDark } = useTheme();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [location, setLocation] = useState(
    localStorage.getItem('lastLocation') || 'Fetching location...'
  );

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch location asynchronously
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation('Geolocation not supported');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude, longitude } }) => {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`
          );
          const data = await response.json();

          let locText;
          if (data?.address) {
            const city = data.address.city || data.address.town || data.address.village || 'Unknown City';
            const country = data.address.country || 'Unknown Country';
            locText = `${city}, ${country}`;
          } else {
            locText = `Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`;
          }

          setLocation(locText);
          localStorage.setItem('lastLocation', locText); // cache for next time
        } catch {
          setLocation(`Lat: ${latitude.toFixed(2)}, Lon: ${longitude.toFixed(2)}`);
        }
      },
      (error) => {
        console.warn('Location error:', error.message);
        setLocation('Location unavailable');
      },
      {
        enableHighAccuracy: false,
        timeout: 5000,
        maximumAge: 300000
      }
    );
  }, []);

  const formatDate = (date) =>
    date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

  const formatTime = (date) =>
    date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

  const tickerContent = `📅 ${formatDate(currentTime)} • ⏰ ${formatTime(currentTime)} • 📍 ${location} • 🏆 Dr. Abdus Salam - Nobel Prize Winner in Physics (1979) • 🔬 Theoretical Physicist & Scientific Pioneer • 🌍 Founder of ICTP, Trieste • `;

  return (
    <div
      className={`w-100 py-3 overflow-hidden ${isDark ? 'bg-secondary text-white' : 'bg-accent-custom text-white'}`}
      style={{ height: '50px' }}
    >
      <div className="ticker d-flex align-items-center h-100">
        <div className="ticker-content">
          <span>{tickerContent}</span>
          <span>{tickerContent}</span>
          <span>{tickerContent}</span>
        </div>
      </div>
    </div>
  );
};

export default GeolocationTicker;
