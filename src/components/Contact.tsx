import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a href="mailto:adhavan955@gmail.com" data-cursor="disable">
                adhavan955@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+917358417698" data-cursor="disable">
                +91 73584 17698
              </a>
            </p>
            <p>
              <a
                href="https://www.linkedin.com/in/adhavan-tsb/"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — adhavan-tsb
              </a>
            </p>
            <p>Chennai, Tamil Nadu, India</p>
            <h4>Education</h4>
            <p>
              B.E. Computer Science &amp; Engineering
              <br />
              Velammal Institute of Technology, Anna University
              <br />
              2020–2024 · CGPA 8.88
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/ADHAVANTSB"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/adhavan-tsb/"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
            <a
              href="mailto:adhavan955@gmail.com"
              data-cursor="disable"
              className="contact-social"
            >
              Email <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Adhavan T S B</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
