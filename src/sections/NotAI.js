import "./NotAI.css";

const points = [
  "No recycled AI scripts",
  "Energetic alignment in every piece",
  "Hand-written, intentional words",
  "Emotionally attuned, lived experience"
];

export default function NotAI(){
  return (
    <section className="band">
      <div className="container">
        <h3>Not AI. Real Words. Real Energy</h3>
        <div className="band-grid">
          {points.map((p,i)=><div className="band-card" key={i}>{p}</div>)}
        </div>
      </div>
    </section>
  );
}
