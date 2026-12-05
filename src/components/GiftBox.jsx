
import { useState } from "react";
import confetti from "canvas-confetti";

function GiftBox() {
  const [isOpen, setIsOpen] = useState(false);

  const openGift = () => {
    setIsOpen(true);

    confetti({
      particleCount: 200,
      spread: 120,
      origin: { y: 0.6 },
      colors: ["#ff75ae", "#ffd700", "#ffffff", "#c77dff"],
    });
  };

  return (
    <div className="gift-section">
      <p className="tag">A LITTLE SURPRISE FOR YOU</p>

      <h2>Something Special! 🎁</h2>

      <div className={`gift-box ${isOpen ? "opened" : ""}`}>
        <div className="gift-lid">
          <div className="gift-bow">🎀</div>
        </div>

        <div className="gift-body">
          <div className="gift-ribbon"></div>
          <div className="gift-content">💖</div>
        </div>
      </div>

      {!isOpen ? (
        <button className="surprise-btn" onClick={openGift}>
          Open My Gift 🎁
        </button>
      ) : (
        <div className="gift-message">
          <h2>Surprise! 💝</h2>
          <p>
            You deserve all the happiness in the world.
            May your birthday be filled with beautiful
            memories and endless smiles!
          </p>
          <h3>Happy Birthday! 🎂</h3>
        </div>
      )}
    </div>
  );
}

export default GiftBox;
