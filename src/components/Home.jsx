import { Link, NavLink } from 'react-router-dom';
import './Home.css'

export default function Home() {
  return (
    <div className="page">
      <div className="home-hero">
        <h1>
          MARVEL
          <br />
          UNIVERSE
        </h1>
        <p>
          Earth's mightiest heroes. Explore the characters, stories, and powers
          that define the Marvel universe.
        </p>
        <NavLink to={'/characters'}>

        <button className="hero-btn"> Meet The Heroes →</button>
        </NavLink>
      </div>
      <div className="stats">
        <div>
          <div className="stat-number">6</div>
          <div className="stat-label">Heroes</div>
        </div>
        <div>
          <div className="stat-number">1</div>
          <div className="stat-label">Team</div>
        </div>
        <div>
          <div className="stat-number">∞</div>
          <div className="stat-label">Stories</div>
        </div>
      </div>
    </div>
  );
}
