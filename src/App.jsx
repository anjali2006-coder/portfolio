import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const App = () => {

  //Creating a state to manage the theme (light/dark)
  const [theme, setTheme] = React.useState(localStorage.getItem('theme')? localStorage.getItem('theme'):'light');


  return (
    <div className="dark:bg-black relative">
          <Navbar theme={theme} setTheme={setTheme}/>
          <Hero/>
          <About/>
          <Skills/>
          <Projects/>
          <Contact/>
    </div>
  );
};

export default App;