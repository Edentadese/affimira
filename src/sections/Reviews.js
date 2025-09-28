import "./Reviews.css";

const items = [
  { q:"Daily affirmations totally shift my day", a:"— User A" },
  { q:"Motivating & real. No fluff.", a:"— User B" },
  { q:"Honest, warm, helpful energy.", a:"— User C" }
];

export default function Reviews(){
  return (
    <section id="reviews" className="section">
      <div className="container">
        <h3>Reviews</h3>
        <div className="rev-grid">
          {items.map((r,i)=>(
            <div className="card rev" key={i}>
              <div className="quote">“</div>
              <div className="q">{r.q}</div>
              <div className="a mute">{r.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
