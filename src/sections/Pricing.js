import "./Pricing.css";

function Tier({price,label,features,primary}){
  return (
    <div className={`card tier ${primary ? "primary":""}`}>
      <div className="price">${price}</div>
      <div className="label">{label}</div>
      <ul className="features">
        {features.map((f,i)=><li key={i}><i/> {f}</li>)}
      </ul>
      <button className={`btn ${primary?"btn-primary":"btn-outline"}`}>{primary?"Subscribe Now":"Purchase"}</button>
    </div>
  );
}

export default function Pricing(){
  return (
    <section id="pricing" className="section">
      <div className="container">
        <h3>Choose the <span className="highlight">Plan</span> that suits your Journey best</h3>
        <div className="tiers">
          <Tier price="4"  label="Monthly"  features={["Premium features"]}/>
          <Tier price="23" label="Yearly"   features={["Full access","Save over 50%","Get your intentions"]} primary/>
          <Tier price="99" label="Lifetime" features={["One-time payment","All premium features"]}/>
        </div>
      </div>
    </section>
  );
}
