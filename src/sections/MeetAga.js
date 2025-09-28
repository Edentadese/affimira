import "./MeetAga.css";
// import aga from "../assets/aga.jpg";

export default function MeetAga(){
  return (
    <section id="about" className="section">
      <div className="container grid-2">
        <div>
          <h2>Meet <span className="highlight">Aga</span> – The Behind Afimira</h2>
          <p className="mute">Short intro about Aga’s voice and intention behind the app.</p>
          <ul className="list">
            <li><i /> Guided Meditations – soothing, high-quality recordings</li>
            <li><i /> Daily Affirmation – one fresh note written by Aga</li>
            <li><i /> Inspiring Podcasts – real stories and growth</li>
          </ul>
        </div>
        <div className="center">
          <div className="card portrait">
            {/* <img src={aga} alt="Aga" /> */}
          </div>
        </div>
      </div>
    </section>
  );
}
