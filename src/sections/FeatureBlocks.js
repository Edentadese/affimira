import "./FeatureBlocks.css";
// import phone from "../assets/phone.png";

const items = [
  { title:"Guided Meditations",  text:"Soothing, high-quality recordings" },
  { title:"Daily Affirmations",   text:"Written by Aga. Delivered to you." },
  { title:"Inspiring Podcasts",   text:"Real stories, real growth" },
];

export default function FeatureBlocks(){
  return (
    <section className="section">
      <div className="container grid-2">
        <div className="feat-list">
          {items.map((it, i)=>(
            <div className="card feat" key={i}>
              <div className="feat-title">{it.title}</div>
              <div className="mute">{it.text}</div>
            </div>
          ))}
        </div>
        <div className="center phone-wrap">
          <div className="pink-glow" />
          {/* <img src={phone} className="phone" alt="App preview" /> */}
        </div>
      </div>
    </section>
  );
}
