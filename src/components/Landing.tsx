import { PropsWithChildren } from "react";
import { profile } from "../content/profile";
import "./styles/Landing.css";

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <section className="landing-section" id="landingDiv">
      <div className="landing-container">
        <div className="landing-intro">
          <h2>Hello! I'm</h2>
          <h1>
            {profile.firstName}
            <br />
            <span>{profile.lastName}</span>
          </h1>
        </div>
        <div className="landing-info">
          <h3>{profile.role}</h3>
          <h2 className="landing-info-h2">
            <div className="landing-h2-1">{profile.company}</div>
          </h2>
        </div>
      </div>
      {children}
    </section>
  );
};

export default Landing;
