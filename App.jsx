import { useState } from 'react';

const services = [
  { icon: '💻', title: 'Web Development', description: 'Modern, responsive websites that help businesses build a strong online presence.' },
  { icon: '📱', title: 'UI / App Design', description: 'Clear, user-friendly digital experiences designed around real people.' },
  { icon: '⚙️', title: 'Technical Support', description: 'Practical guidance to keep your digital projects working smoothly.' },
];

const projects = [
  { number: '01', title: 'Business Website', category: 'Web Design', description: 'A professional online home for a growing business.' },
  { number: '02', title: 'Online Store', category: 'E-commerce', description: 'A simple shopping experience for products and customers.' },
  { number: '03', title: 'Personal Portfolio', category: 'Development', description: 'A focused space to present skills, work and achievements.' },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFormStatus('Thanks for reaching out! Your demo message has been received.');
    form.reset();
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="header">
        <nav className="container nav" aria-label="Main navigation">
          <a className="logo" href="#home" onClick={closeMenu}>Tech<span>Nova.</span></a>
          <button className="menu-btn" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? '✕' : '☰'}
          </button>
          <div className={menuOpen ? 'links show' : 'links'}>
            <a onClick={closeMenu} href="#home">Home</a>
            <a onClick={closeMenu} href="#services">Services</a>
            <a onClick={closeMenu} href="#about">About</a>
            <a onClick={closeMenu} href="#projects">Projects</a>
            <a className="nav-contact" onClick={closeMenu} href="#contact">Contact</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <p className="eyebrow">CREATIVE DIGITAL SOLUTIONS</p>
            <h1>We build digital ideas into <span>reality.</span></h1>
            <p className="hero-text">We help people and businesses create a strong online presence through simple, modern technology.</p>
            <a className="button" href="#services">Explore Services <span aria-hidden="true">→</span></a>
          </div>
          <div className="orb" aria-hidden="true" />
        </section>

        <section className="section container" id="services">
          <div className="heading">
            <p className="eyebrow">WHAT WE DO</p>
            <h2>Our Services</h2>
            <p>Useful digital services designed around your goals.</p>
          </div>
          <div className="cards">
            {services.map((service) => (
              <article className="card" key={service.title}>
                <div className="icon" aria-hidden="true">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="container about-inner">
            <div>
              <p className="eyebrow">ABOUT TECHNOVA</p>
              <h2>Technology made simple.</h2>
            </div>
            <p>Our goal is to make technology useful, accessible and easy to understand. We focus on clear design, reliable development and solutions that help people move forward.</p>
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="heading">
            <p className="eyebrow">OUR WORK</p>
            <h2>Featured Projects</h2>
            <p>A few examples of the digital experiences we create.</p>
          </div>
          <div className="cards">
            {projects.map((project) => (
              <article className="project" key={project.number}>
                <b>{project.number}</b>
                <div>
                  <small>{project.category}</small>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <span aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow">GET IN TOUCH</p>
              <h2>Have a project in mind?</h2>
              <p>Send us a message and let's discuss your idea.</p>
            </div>
            <form onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" placeholder="Your name" autoComplete="name" required />
              <label className="sr-only" htmlFor="contact-email">Your email</label>
              <input id="contact-email" name="email" type="email" placeholder="Your email" autoComplete="email" required />
              <label className="sr-only" htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" name="message" placeholder="Write your message" rows="4" required />
              <button className="button" type="submit">Send Message <span aria-hidden="true">→</span></button>
              <p className="success" role="status" aria-live="polite">{formStatus}</p>
              <p className="form-note">Demo form only — messages are not sent to a server.</p>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <div className="container foot">
          <a className="logo" href="#home">Tech<span>Nova.</span></a>
          <p>© {new Date().getFullYear()} TechNova. Built as a learning project.</p>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}
