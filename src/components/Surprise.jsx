
import GiftBox from "./GiftBox";
import BirthdayCake from "./BirthdayCake";
import MusicPlayer from "./MusicPlayer";
import BirthdayLetter from "./BirthdayLetter";

function Surprise() {
  return (
    <>
    
      <section id="surprise" className="surprise-section">
        <div className="section-content">
          <p className="tag">
            A LITTLE MESSAGE FOR YOU
          </p>

          <h2>
            You Are Truly <span>Special! 💗</span>
          </h2>

          <div className="message-card">
            <div className="heart">💝</div>

            <p>
              On your special day, I wish you endless
              happiness, beautiful memories and success.
            </p>

            <h3>Happy Birthday! 🎉</h3>
          </div>
        </div>
      </section>

      <GiftBox />
      <BirthdayCake />
      <MusicPlayer />
      <BirthdayLetter />
    </>
  );
}

export default Surprise;
