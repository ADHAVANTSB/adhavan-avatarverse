import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";
import { profile, socials } from "../content/profile";

const Contact = () => {
  return (
    <section
      className="contact-section section-container"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-container">
        <h3 id="contact-title">Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a href={`mailto:${profile.email}`} data-cursor="disable">
                {profile.email}
              </a>
            </p>
            <p>
              <a href={profile.phoneHref} data-cursor="disable">
                {profile.phone}
              </a>
            </p>
            <p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — adhavan-tsb
              </a>
            </p>
            <p>{profile.location}</p>
            <h4>Education</h4>
            <p>
              {profile.education.degree}
              <br />
              {profile.education.institution}
              <br />
              {profile.education.period} · {profile.education.grade}
            </p>
          </div>

          <div className="contact-box">
            <h4>Social</h4>
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={social.id === "email" ? undefined : "noreferrer"}
                data-cursor="disable"
                className="contact-social"
              >
                {social.label} <MdArrowOutward />
              </a>
            ))}
          </div>

          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>{profile.name}</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
