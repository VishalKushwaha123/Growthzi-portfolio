import "./Testimonials.css";
import "./RecentExperience.css";

function ExperienceSection() {
  const testimonials = [
    {
      name: "Igor Erimidji",
      role: "Software Engineer @ EPAM Systems",
      image: "https://img.freepik.com/free-photo/portrait-expressive-young-man-wearing-formal-suit_273609-6942.jpg",
      text:
        "Working together was smooth and productive. He takes responsibility seriously and always focuses on writing maintainable and scalable code.",
    },
    {
      name: "Islomkhujja Akhorov",
      role: "Product Manager",
      image: "https://stock.pincel.app/wp-content/uploads/2023/11/00184-Studio_headshot_young_man_in_a_tailored_suit_and_polished_tie_full_body_facing_the_camera_against_a_backdrop_with_a_sophisti.jpg",
      text:
        "Strong product mindset with solid frontend knowledge. He understands requirements quickly and delivers clean, user-focused solutions.",
    },
  ];

  return (
    <>
      <section className="growthzi-testimonials">
        <h2 className="growthzi-testimonials-title">Testimonials</h2>
        <div className="growthzi-testimonials-subtitle">
          Feedback from people I have closely worked with on real-world products.
        </div>

        <div className="growthzi-testimonials-list">
          {testimonials.map((item, index) => (
            <div className="growthzi-testimonial-card" key={index}>
              <img
                src={item.image}
                alt={item.name}
                className="growthzi-testimonial-avatar"
              />
              <div className="growthzi-testimonial-name">{item.name}</div>
              <div className="growthzi-testimonial-role">{item.role}</div>
              <div className="growthzi-testimonial-text">{item.text}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="growthzi-experience">
        <h2 className="growthzi-experience-title">Recent Experience</h2>
        <div className="growthzi-experience-subtitle">
          Professional roles and responsibilities handled in recent projects.
        </div>

        <div className="growthzi-experience-card">
          <div className="growthzi-experience-role">
            Chief Technology Officer
            <span className="growthzi-experience-company">
              Molly’s Marketplace
            </span>
          </div>

          <div className="growthzi-experience-duration">
            May 2022 – Aug 2022 (4 Months)
          </div>

          <ul className="growthzi-experience-points">
            <li>
              Built and maintained Chrome extensions using React and Webpack.
            </li>
            <li>
              Led backend integration for authentication and core services.
            </li>
            <li>
              Designed scalable ecommerce infrastructure using AWS services.
            </li>
            <li>
              Reviewed frontend code and guided sprint planning.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}

export default ExperienceSection;
