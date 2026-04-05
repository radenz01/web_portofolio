import heroBg from "../assets/hero.png";
import { AnimatePresence } from "framer-motion";

const Home = () => {
  return (
    <section className="hero">
      {/* KIRI (TEKS) */}
      <div className="hero-text">
        <p className="hero-intro">Hello everyone, welcome to my portfolio website</p>

        <h1 className="hero-name">
          I’m <span>Fais Cahyo</span>
        </h1>

        <h2 className="hero-role">
          Web Developer & UI Designer
        </h2>

        <p className="hero-desc">
          I am a Computer Engineering student at the University of Papua.
          I created this website to fulfil Assignment 1 for the Advanced Web Programming course.
          The aim of this assignment is for students to be able to apply components, props and routing; 
          to use CSS to design the interface; and to build a simple, well-structured React application.
        </p>
      </div>

      {/* KANAN (HERO IMAGE) */}
      <div className="hero-image">
        <img src={heroBg} alt="hero" />
      </div>
    </section>
  );
};

export default Home;