import "./DownloadCTA.css";
// import play from "../assets/play.svg";
// import appstore from "../assets/appstore.svg";
// import agaPhone from "../assets/aga-holding.png";

export default function DownloadCTA(){
  return (
    <section id="download" className="section dl">
      <div className="container dl-box">
        <div className="dl-text">
          <h3>Download Now To Get Started!</h3>
          <div className="dl-stores">
            {/* <img src={play} alt="Google Play" />
            <img src={appstore} alt="App Store" /> */}
          </div>
        </div>
        <div className="dl-img">
          {/* <img src={agaPhone} alt="Holding phone" /> */}
        </div>
      </div>
    </section>
  );
}
