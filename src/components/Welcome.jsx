import confetti from "canvas-confetti";
function Welcome({ onOpen }) {
  return (
    <section id="welcome" className="welcome-section">
      <div className="welcome-content">
        <p className="tag">A SPECIAL DAY IS HERE ✨</p>

        <h1>Happy Birthday! 🎂</h1>

        <h2>A Beautiful Surprise Awaits You 💗</h2>

        <p>
          Today is all about happiness, smiles and beautiful memories.
        </p>

        <button
          type="button"
          className="surprise-button"
          onClick={() => {
            confetti({
              particleCount: 150,
              spread: 100,
              origin: { y: 0.6 },
            });

            window.scrollBy({
              top: 600,
              behavior: "smooth",
            });

            onOpen();
          }}
        >
          Open Your Surprise 🎁
        </button>
      </div>
    </section>
  );
}

export default Welcome;
