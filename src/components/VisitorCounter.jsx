import React, { useEffect, useState } from "react";

const VisitorCounter = () => {
  const [count, setCount] = useState(null);

  useEffect(() => {
    // Replace "drsalam-biography" with a unique string for your site
    fetch("https://api.countapi.xyz/hit/drsalam-biography/visits")
      .then((res) => res.json())
      .then((data) => setCount(data.value));
  }, []);

  return (
    <p className="mb-0 text-white-50">
      👥 Visitors: {count !== null ? count : "Loading..."}
    </p>
  );
};

export default VisitorCounter;
