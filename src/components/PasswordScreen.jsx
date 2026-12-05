
import { useState } from "react";
import "./PasswordScreen.css";

function PasswordScreen({ onUnlock }) {
  const [password, setPassword] = useState("");
  const [wrongPassword, setWrongPassword] = useState(false);

  const correctPassword = "1912";

  const checkPassword = (e) => {
    e.preventDefault();

    if (password === correctPassword) {
      onUnlock();
    } else {
      setWrongPassword(true);
      setPassword("");
    }
  };

  return (
    <section className="password-screen">
      <div className="red-glow glow-one"></div>
      <div className="red-glow glow-two"></div>

      <div className="password-card">
        <div className="lock-icon">🔒</div>

        <div className="neon-line"></div>

        <h1>ACCESS REQUIRED</h1>
        <p className="password-subtitle">
          A Special Surprise Awaits You
        </p>

        <form onSubmit={checkPassword}>
          <label>ENTER SECRET PASSWORD</label>

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            autoFocus
            onChange={(e) => {
              setPassword(e.target.value);
              setWrongPassword(false);
            }}
          />

          {wrongPassword && (
            <p className="wrong-password">
              ⚠ ACCESS DENIED — TRY AGAIN
            </p>
          )}

          <button type="submit">
            UNLOCK ACCESS
            <span> →</span>
          </button>
        </form>

        <div className="password-footer">
          <span>●</span> SECURE ACCESS SYSTEM
        </div>
      </div>
    </section>
  );
}

export default PasswordScreen;
