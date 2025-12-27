import "./RecentCases.css";

function RecentCases() {
  const cases = [
    {
      title: "ipek yolu",
      description:
        "Online B2B marketplace with social automation capabilities.",
      image: "https://th.bing.com/th/id/OIP.OgTaHZrPsv5dko8EyDyHvAHaEJ?w=315&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      button: "Explore Now",
    },
    {
      title: "Developer Portfolio",
      description:
        "Online match ticket selling application for organizing cyber matches.",
      image: "https://th.bing.com/th/id/OIP.8B1bW5NE6BSONOh5gZ0udAHaEK?w=259&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
      button: "Explore Case Study",
    },
        {
      title: "Explore Portfolio",
      description:
        "Online match ticket selling application for organizing cyber matches.",
      image: "https://images.pexels.com/photos/326503/pexels-photo-326503.jpeg?cs=srgb&dl=pexels-tranmautritam-326503.jpg&fm=jpg",
      button: "Explore Case Study",
    },
  ];

  return (
    <section className="growthzi-cases">
      <h2 className="growthzi-cases-title">Recent Cases</h2>
      <p className="growthzi-cases-subtitle">
        I am a product-oriented Software Engineer with a business mindset.
      </p>

      <div className="growthzi-cases-list">
        {cases.map((item) => (
          <div className="growthzi-case-card" key={item.title}>
            <div className="growthzi-case-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <button>{item.button}</button>
            </div>
            <div className="growthzi-case-image">
              <img src={item.image} alt={item.title} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default RecentCases;
