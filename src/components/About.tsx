import "./styles/About.css";
import { profile } from "../content/profile";

const About = () => {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-me">
        <h3 className="title" id="about-title">
          About Me
        </h3>
        <p className="para">{profile.about}</p>
      </div>
    </section>
  );
};

export default About;
