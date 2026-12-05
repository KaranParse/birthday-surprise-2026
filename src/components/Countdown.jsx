
import { useEffect, useState, useRef } from "react";
import "./Countdown.css";

function Countdown({ onComplete }) {
  // const birthday = new Date("2026-12-19T00:00:00");
  const birthday = new Date(Date.now() + 1 * 60 * 1000);

  const tickSound = useRef(null);

  const [soundEnabled, setSoundEnabled] = useState(false);
  const [time, setTime] = useState(calculateTime);
  const [particles, setParticles] = useState([]);
  const [shootingStars, setShootingStars] = useState([]);

  function calculateTime() {
    const difference = birthday - Date.now();

    if (difference <= 0) return null;

    return {
      days: Math.floor(difference / 86400000),
      hours: Math.floor((difference / 3600000) % 24),
      minutes: Math.floor((difference / 60000) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      milliseconds: difference % 1000,
    };
  }

  const [stars] = useState(() =>
    Array.from({ length: 120 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 3,
    }))
  );

  // Create audio once
  useEffect(() => {
    tickSound.current = new Audio("/sounds/tick.mp3");
    tickSound.current.preload = "auto";

    return () => {
      tickSound.current?.pause();
      tickSound.current = null;
    };
  }, []);

  // Enable sound after first user interaction
  useEffect(() => {
    const startSound = async () => {
      if (!tickSound.current) return;

      try {
        tickSound.current.currentTime = 0;
        await tickSound.current.play();
        tickSound.current.pause();
        tickSound.current.currentTime = 0;
        setSoundEnabled(true);
      } catch (error) {
        console.log("Sound permission pending");
      }
    };

    window.addEventListener("click", startSound, { once: true });
    window.addEventListener("keydown", startSound, { once: true });

    return () => {
      window.removeEventListener("click", startSound);
      window.removeEventListener("keydown", startSound);
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(calculateTime());
    }, 10);

    return () => clearInterval(timer);
  }, []);

  // Clock ticking sound
  useEffect(() => {
    if (!soundEnabled || !tickSound.current) return;

    const playTick = () => {
      if (!tickSound.current) return;

      tickSound.current.currentTime = 0;
      tickSound.current.play().catch(() => {});
    };

    playTick();

    const soundTimer = setInterval(playTick, 1000);

    return () => clearInterval(soundTimer);
  }, [soundEnabled]);

  // Birthday reached
  useEffect(() => {
    if (time === null) onComplete?.();
  }, [time, onComplete]);

  // Particles and shooting stars
  useEffect(() => {
    let particleId = 0;
    let shootingId = 0;

    const particleTimer = setInterval(() => {
      const id = particleId++;

      setParticles((old) => [
        ...old,
        {
          id,
          left: Math.random() * 100,
          size: 2 + Math.random() * 4,
          duration: 5 + Math.random() * 6,
        },
      ]);

      setTimeout(() => {
        setParticles((old) =>
          old.filter((item) => item.id !== id)
        );
      }, 12000);
    }, 300);

    const shootingTimer = setInterval(() => {
      const id = shootingId++;

      setShootingStars((old) => [
        ...old,
        {
          id,
          top: Math.random() * 50,
          left: 50 + Math.random() * 50,
        },
      ]);

      setTimeout(() => {
        setShootingStars((old) =>
          old.filter((item) => item.id !== id)
        );
      }, 2000);
    }, 3000);

    return () => {
      clearInterval(particleTimer);
      clearInterval(shootingTimer);
    };
  }, []);

  return (
    <section className="countdown-section">

      <div id="particles-container">
        {particles.map((particle) => (
          <div
            className="particle"
            key={particle.id}
            style={{
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
      </div>

      <div id="stars-container">
        {stars.map((star) => (
          <div
            className="star"
            key={star.id}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}

        {shootingStars.map((star) => (
          <div
            className="shooting-star"
            key={star.id}
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
            }}
          />
        ))}
      </div>

      <div className="blood-moon" />
      <div className="cosmic-eye" />

      <div className="container">
        <div className="countdown-heading">
          <div className="birthday-icon">
            🌸 ✨ 🌸
          </div>

          <h1>SOMETHING IS COMING...</h1>
          <p>Time reveals everything.</p>

          <div className="heading-decoration">
            ─────── ✨ ───────
          </div>
        </div>

        {time ? (
          <div className="countdown-frame">
            <div className="countdown-container">
              {Object.entries(time).map(([label, value]) => (
                <div className="col" key={label}>
                  <div className="countdown-box">
                    <h2>
                      {String(value).padStart(
                        label === "milliseconds" ? 3 : 2,
                        "0"
                      )}
                    </h2>

                    <span>{label.toUpperCase()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <h2>HAPPY BIRTHDAY! 🎂🎉</h2>
        )}
      </div>
    </section>
  );
}

export default Countdown;
