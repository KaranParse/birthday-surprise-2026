import PasswordScreen from "./components/PasswordScreen";
import Countdown from "./components/Countdown";
import { useState, useCallback } from "react";

import LoadingScreen from "./components/LoadingScreen";
import FloatingElements from "./components/FloatingElements";
import FloatingNav from "./components/FloatingNav";
import Welcome from "./components/Welcome";
import Surprise from "./components/Surprise";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";

import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [countdownComplete, setCountdownComplete] = useState(false);

  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState("");
  const [wrongPassword, setWrongPassword] = useState(false);

  const correctPassword = "1912";

  const finishLoading = useCallback(() => {
    setLoading(false);
  }, []);

  const checkPassword = (e) => {
    e.preventDefault();

    if (password === correctPassword) {
      setIsUnlocked(true);
      setWrongPassword(false);
    } else {
      setWrongPassword(true);
      setPassword("");
    }
  };

  if (loading) {
    return <LoadingScreen onComplete={finishLoading} />;
  }

  if (!isUnlocked) {
  return (
    <PasswordScreen
      onUnlock={() => setIsUnlocked(true)}
    />
  );
}
  if (!countdownComplete) {
    return (
      <Countdown
        onComplete={() => {
          setCountdownComplete(true);
          setOpened(true);
        }}
      />
    );
  }

  return (
    <>
      <FloatingElements />

      {opened && <FloatingNav />}

      <main>
        <Welcome onOpen={() => setOpened(true)} />

        {opened && (
          <>
            <ScrollReveal>
              <Surprise />
            </ScrollReveal>

            <ScrollReveal>
              <Gallery />
            </ScrollReveal>

            <ScrollReveal>
              <Footer />
            </ScrollReveal>
          </>
        )}
      </main>
    </>
  );
}

export default App;
