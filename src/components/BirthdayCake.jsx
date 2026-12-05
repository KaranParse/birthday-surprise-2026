
import { useState } from "react";
import confetti from "canvas-confetti";

function BirthdayCake() {
  const [blown, setBlown] = useState(false);

  const blowCandles = () => {
    setBlown(true);

    confetti({
      particleCount: 180,
      spread: 100,
      origin: { y: 0.6 },
      colors: ["#ff75ae", "#ffd700", "#ffffff"],
    });
  };

  return (
    <section className="cake-section">
      <p className="tag">MAKE A WISH</p>

      <h2>Time For Birthday Cake! 🎂</h2>

      <div className="birthday-cake">
        <div className="candles">
          {[1, 2, 3].map((item) => (
            <div className="candle" key={item}>
              {!blown && <div className="flame"></div>}
            </div>
          ))}
        </div>

        <div className="cake-top"></div>
        <div className="cake-middle"></div>
        <div className="cake-bottom"></div>
        <div className="cake-plate"></div>
      </div>

      {!blown ? (
        <button
          className="surprise-btn"
          onClick={blowCandles}
        >
          Blow The Candles 🕯️
        </button>
      ) : (
        <div className="wish-message">
          <h2>✨ Make Your Wish! ✨</h2>
          <p>
            May all your dreams come true.
            Keep smiling and shining forever! 💖
          </p>
          <h3>Happy Birthday! 🎉</h3>
        </div>
      )}
    </section>
  );
}

export default BirthdayCake;
