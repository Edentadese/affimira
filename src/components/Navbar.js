import "./Navbar.css";

export default function Navbar(){
  return (
    <header className="nav">
      <div className="container nav-row">
        <div className="nav-brand">Afimira</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#pricing">Pricing</a>
          <a href="#reviews">Reviews</a>
        </nav>
        <a href="#download" className="btn btn-primary">Get Started</a>
      </div>
    </header>
  );
}
