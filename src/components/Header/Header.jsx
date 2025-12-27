import "./Header.css";

function Header() {
  return (
    <header className="growthzi-hero">
      <div className="growthzi-hero-content">
        <div className="growthzi-hero-subtitle">HI, MY NAME IS</div>

        <h1 className="growthzi-hero-name">Vishal Kushwaha</h1>

        <div className="growthzi-hero-role">
          I am a Software Engineer
        </div>

        <div className="growthzi-hero-description">
          I am a frontend-focused engineer with a strong interest in building
          clean, scalable, and user-friendly web applications using modern
          technologies.
        </div>

        <button className="growthzi-hero-button">
          Let’s Get Started
        </button>

        <div className="growthzi-hero-companies">
          <img src="https://www.bing.com/th/id/OIP.IlCX4TmZcAla02ERb-L4wQAAAA?w=204&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2" alt="Company 1" />
          <img src="https://www.bing.com/th/id/OIP.D4O7ca0h2UmseDfwSFXNVgHaEK?w=284&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2" alt="Company 2" />
          <img src="https://www.bing.com/th/id/OIP._aZs4C38bbxTMjTmsa2kyQHaHa?w=204&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2" alt="Company 3" />
          <img src="https://www.bing.com/th/id/OIP.MpUS6IYK5RdTzwHw520p3AHaEd?w=290&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2" alt="Company 4" />
          <img src="https://www.bing.com/th/id/OIP.z3Nc4dMqIvjksgP2wMRQTgHaHa?w=208&h=211&c=8&rs=1&qlt=90&o=6&dpr=1.5&pid=3.1&rm=2" alt="Company 5" />
        </div>
      </div>
    </header>
  );
}

export default Header;
