import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import { config } from "../config";

const Landing = ({ children }: PropsWithChildren) => {
  const nameParts = config.developer.fullName.split(" ");
  const firstName = nameParts[0] || config.developer.name;
  const lastName = nameParts.slice(1).join(" ") || "";

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              {firstName.toUpperCase()}
              {"\u00A0"}
              <br />
              {lastName && (
                <span className="landing-lastname">{lastName.toUpperCase()}</span>
              )}
            </h1>
          </div>
          <div className="landing-info">
            <h3>A</h3>
            <h2 className="landing-info-h2 landing-founder">
              <div className="landing-founder-line">Founder Of</div>
              <div className="landing-founder-brand">Amtecz</div>
            </h2>
            <h2>
              <div className="landing-h2-info">MERN Stack Developer</div>
              <div className="landing-h2-info-1">Next.js Developer</div>
            </h2>
          </div>
          <div className="mobile-photo">
            <picture>
              <source srcSet="/images/ahsan.webp" type="image/webp" />
              <img
                src="/images/ahsan.jpeg"
                alt="Ahsan Imran — Founder of Amtecz, MERN Stack and AI developer"
                loading="eager"
                decoding="async"
              />
            </picture>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
