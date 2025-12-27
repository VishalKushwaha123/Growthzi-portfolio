import "./Contact.css";

function Contact() {
  return (
    <section className="growthzi-contact">
      <h2>Contact Me</h2>
      <p>
        I am a motivated frontend developer focused on creating scalable and visually appealing web interfaces. I enjoy transforming ideas into real products.
      </p>

      <input placeholder="Name" />
      <input placeholder="Email" />
      <textarea placeholder="Message" />

      <button>Send</button>
    </section>
  );
}

export default Contact;
