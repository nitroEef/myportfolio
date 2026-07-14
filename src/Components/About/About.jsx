import React from "react";
import "./About.css";

const skills = [
  "React",
  "JavaScript",
  "CSS",
  "Github",
  "Figma"
];

const About = () => {
  return (
    <section className="about" id="About">

      {/* animated svg background */}
      <svg className="about-svg" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="80" />
      </svg>


      <div className="about-container">


        <div className="about-image">

          <div className="glass-card">

            <div className="avatar-box">
              <span>N</span>
            </div>

            <h3>Frontend Developer</h3>

            <p>
              I create modern and simple websites
              that people enjoy using.
            </p>

          </div>

        </div>



        <div className="about-content">


          <span className="about-tag">
            About Me
          </span>


          <h2>
            I build websites that look
            <span> beautiful </span>
            and work smoothly.
          </h2>


          <p>
            Hi, I'm Lateef. I'm a frontend developer
            who loves creating clean, responsive,
            and user-friendly websites.
          </p>


          <p>
            I enjoy turning ideas into real websites
            using modern tools like React and JavaScript.
          </p>



           <div className="skillis">

            {skills.map((skill)=>(
              <span key={skill}>
                {skill}
              </span>
            ))}

          </div>
 


          <a href="/resume.pdf" download className="about-btn">
            Download Resume
          </a>


        </div>


      </div>

    </section>
  );
};


export default About;