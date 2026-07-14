import React from 'react';
import Header from "../Components/Header/Header";
 import Herosection from '../Components/Herosection/Herosection';
import About from '../Components/About/About';
import Skills from '../Components/Skills/Skills';
import Project from '../Components/Project/Project';
import Contact from '../Components/Contact/Contact';
import Footer from '../Components/Footer/Footer';
// import './HomePage.css';

const HomePage = () => {
  return (
    <div className="homepage">
      <Header />

       <main>
        <section id="Home">
          <Herosection />
        </section>

       <section id="About-me">
          <About />
        </section>

         <section id="Skills">
          <Skills />
        </section>

        <section id="Projects">
          <Project />
        </section>

        <section id="Contact">
          <Contact />
        </section>    
      </main>- 

       <Footer /> 
    </div>
  );
};

export default HomePage;


