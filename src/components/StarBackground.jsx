import { useEffect, useState } from "react";

// id, size, x, y, opacity, animationDuration
// id, size, x, y, delay, animationDuration

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    generateStars();
    generateMeteors();

    const handleResize = () => {
      generateStars();
    };

    window.addEventListener("resize", handleResize); // Regenerate stars on window resize
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const generateStars = () => {
    const numStars = Math.floor(
      (window.innerWidth * window.innerHeight) / 10000
    ); // Density of stars

    const newStars = [];

    for (let i = 0; i < numStars; i++) {
      const size = Math.random() * 3 + 1; // Size between 1 and 4
      const x = Math.random() * 100; // X position in percentage
      const y = Math.random() * 100; // Y position in percentage
      const opacity = Math.random() * 0.5 + 0.5; // Opacity between 0.5 and 1
      const animationDuration = Math.random() * 4 + 2; // Duration between 2s and 6s
      newStars.push({ id: i, size, x, y, opacity, animationDuration });
    }
    setStars(newStars);
  };

  const generateMeteors = () => {
    const numMeteors = 4;
    const newMeteors = [];

    for (let i = 0; i < numMeteors; i++) {
      const size = Math.random() * 2 + 1; // Size between 1 and 3
      const x = Math.random() * 100; // X position in percentage
      const y = Math.random() * 20; // Y position in percentage
      const delay = Math.random() * 15; // Delay between 0s and 15s
      const animationDuration = Math.random() * 3 + 3; // Duration between 3s and 6s
      newMeteors.push({ id: i, size, x, y, delay, animationDuration });
    }
    setMeteors(newMeteors);
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star animate-pulse-subtle"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            top: `${star.y}%`,
            left: `${star.x}%`,
            opacity: star.opacity,
            animationDuration: `${star.animationDuration}s`,
          }}
        ></div>
      ))}

      {meteors.map((meteor) => (
        <div
          key={meteor.id}
          className="meteor animate-meteor"
          style={{
            width: `${meteor.size * 50}px`,
            height: `${meteor.size * 2}px`,
            top: `${meteor.y}%`,
            left: `${meteor.x}%`,
            animationDelay: meteor.delay,
            animationDuration: `${meteor.animationDuration}s`,
          }}
        ></div>
      ))}
    </div>
  );
};
