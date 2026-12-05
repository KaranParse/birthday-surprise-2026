
import { useEffect, useState } from "react";

function BirthdayLetter() {
  const message = `Dear Best Friend,

Happy Birthday! 🎂💗

I hope your special day is filled with happiness,
laughter and beautiful memories.

Thank you for being such an amazing friend.
May all your dreams come true!

Keep smiling and stay blessed.

Once again, Happy Birthday! 🎉`;

  const [started, setStarted] = useState(false);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    if (!started) return;

    let index = 0;

    const timer = setInterval(() => {
      index++;
      setTypedText(message.slice(0, index));

      if (index >= message.length) {
        clearInterval(timer);
      }
    }, 45);

    return () => clearInterval(timer);
  }, [started]);

  return (
    <section className="letter-section">
      <div className="letter-card">
        <p className="tag">A SPECIAL LETTER 💌</p>
        <h2>A Message For You</h2>

        {!started ? (
          <button
            className="letter-button"
            onClick={() => setStarted(true)}
          >
            Open Your Letter 💗
          </button>
        ) : (
          <p className="typed-message">
            {typedText}
            {typedText.length < message.length && (
              <span className="cursor">|</span>
            )}
          </p>
        )}
      </div>
    </section>
  );
}

export default BirthdayLetter;
