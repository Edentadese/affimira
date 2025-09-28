import "./Hero.css";
// import hero from "../assets/hero.png";
// import play from "../assets/play.svg";
// import appstore from "../assets/appstore.svg";

export default function Hero(){
  return (
    <section id="home" className="section hero">
      <div className="container hero-row">
        <div className="hero-text">
          <div className="badge">Push to start</div>
          <h1>Daily <span className="highlight">Affirmations</span> & Meditations</h1>
          <p className="mute">Not AI. Real words & real energy hand-written by Aga.</p>
          <div className="stores">
            {/* <img src={play} alt="Google Play" />
            <img src={appstore} alt="App Store" /> */}
          </div>
          <div className="chips">
            <span>100k+ mindful sessions</span>
            <span>Emotionally curated content</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="pink-glow" />
          {/* <img src={hero} alt="Hero" /> */}
        </div>
      </div>
    </section>
  );
}
