import React from "react";
import "./Footer.css";
import { 
  FaGithub, 
  FaLinkedin, 
  FaTwitter, 
  FaHeart 
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Ajibade Lateef</h2>
          <p>
            Building beautiful digital experiences with creativity and clean code.
          </p>
        </div>

        <div className="footer-links">
          <a href="#Home">Home</a>
          <a href="#About-me">About</a>
          <a href="#Skills">Skills</a>
          <a href="#Projects">Projects</a>
          <a href="#Contact">Contact</a>
        </div>

        <div className="footer-socials">
          <a href="#">
            <FaGithub />
          </a>
          <a href="#">
            <FaLinkedin />
          </a>
          <a href="#">
            <FaTwitter />
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NitroEef. Made with 
          <FaHeart className="heart"/> and passion.
        </p>
      </div>

    </footer>
  );
};

export default Footer;