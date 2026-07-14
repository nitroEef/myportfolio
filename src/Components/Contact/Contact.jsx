import React from "react";
import "./Contact.css";
import { FaEnvelope, FaPhone, FaLocationDot, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa6";

export default function Contact(){
  return (
    <section className="contact" id="Contact">
      <div className="glow glow1"></div>
      <div className="glow glow2"></div>
      <div className="contact-inner">
        <div className="contact-info">
          <span className="badge"><span className="dot"></span> Available for freelance</span>
          <h2>Let's build something <span>amazing.</span></h2>
          <p>Have a project, startup or idea? I'd love to hear about it.</p>

          <div className="info-item"><FaEnvelope/> ajibadelateef17@gmail.com</div>
          <div className="info-item"><FaPhone/> +2348136340736</div>
          <div className="info-item"><FaLocationDot/> Nigeria</div>

          <div className="socials">
            <a href="#"><FaGithub/></a>
            <a href="#"><FaLinkedin/></a>
          </div>
        </div>

        <form className="contact-card">
          <div className="field">
            <input type="text" required/>
            <label>Full Name</label>
          </div>

          <div className="field">
            <input type="email" required/>
            <label>Email Address</label>
          </div>

          <div className="field">
            <input type="text" required/>
            <label>Subject</label>
          </div>

          <div className="field">
            <textarea rows="6" required></textarea>
            <label>Your Message</label>
          </div>

          <button type="submit">
            Send Message <FaPaperPlane/>
          </button>
        </form>
      </div>
    </section>
  )
}
