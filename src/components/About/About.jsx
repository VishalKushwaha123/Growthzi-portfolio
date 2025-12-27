import "./About.css";

function About() {
  return (
    <section className="growthzi-about">
      <img
        src="https://tse4.mm.bing.net/th/id/OIP.gbxZ14g5oKhBACGLmvHxRgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3"
        alt="profile"
        className="growthzi-about-img"
      />

      <div>
        <h2 className="growthzi-about-title">About Me</h2>

        <div className="growthzi-about-text">
          I am a motivated frontend developer focused on creating
          scalable and visually appealing web interfaces. I enjoy
          transforming ideas into real products.
        </div>

        <button className="growthzi-about-btn">
          Download Resume
        </button>
      </div>
    </section>
  );
}

export default About;
