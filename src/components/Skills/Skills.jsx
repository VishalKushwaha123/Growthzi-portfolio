import "./Skills.css";

function Skills() {
  const skillsData = [
    {
      category: "Programming",
      image: "https://woz-u.com/wp-content/uploads/2022/06/Evolution-of-Coding-scaled.jpg",
      skills: ["JavaScript", "Python", "C", "C++"]
    },
    {
      category: "Development",
      image: "https://tse4.mm.bing.net/th/id/OIP.2Y0B9iqNwcbQCL27oJgmAwHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
      skills: ["React.js", "HTML5", "CSS3", "Node.js", "Express.js"]
    },
    {
      category: "Mobile App",
      image: "https://tse4.mm.bing.net/th/id/OIP.PbTXm_1EyN7pHNPP_IFIIQHaDW?rs=1&pid=ImgDetMain&o=7&rm=3",
      skills: ["React Native", "Expo", "Android Basics"]
    }
  ];

  return (
    <section className="growthzi-skills">
      <h2 className="growthzi-skills-title">Skills</h2>
      <p className="growthzi-skills-subtitle">
        Tools and technologies I work with to build modern applications.
      </p>

      <div className="growthzi-skills-grid">
        {skillsData.map((item) => (
          <div className="growthzi-skills-card" key={item.category}>
            <img
              src={item.image}
              alt={item.category}
              className="growthzi-skills-image"
            />

            <h4 className="growthzi-skills-category">{item.category}</h4>

            <ul className="growthzi-skills-list">
              {item.skills.map((skill) => (
                <li className="growthzi-skill-item" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
