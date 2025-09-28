import "./Published.css";

const cards = Array.from({length:6}).map((_,i)=>({
  title:`Title: Latest Meditation ${i+1}`,
  desc:"Short description lorem ipsum dolor sit amet",
  date:"Published on: 28 Jun, 2025",
  img:null
}));

export default function Published(){
  return (
    <section className="section">
      <div className="container">
        <div className="pub-head">
          <h3><span className="mute">Recently</span> <span className="highlight">Published</span></h3>
          <div className="tabs">
            <button className="tab active">Affirmation</button>
            <button className="tab">Meditation</button>
            <button className="tab">Podcast</button>
          </div>
        </div>
        <div className="pub-grid">
          {cards.map((c,i)=>(
            <article className="card pub" key={i}>
              <div className="thumb" />
              <div className="pub-body">
                <div className="date">{c.date}</div>
                <div className="title">{c.title}</div>
                <div className="desc mute">{c.desc}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
