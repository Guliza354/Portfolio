import { useEffect } from "react";
import Header from "./assets/Components/Header/Header";
import Home from "./assets/Components/Home/Home";
import Skills from "./assets/Components/Skills/Skills";
import Projects from "./assets/Components/Projects/Projects";
import Contacts from "./assets/Components/Contacts/Contacts";
import "./index.css";

function App() {
  useEffect(() => {
    const starCount = 150;
    const stars = [];

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div");
      star.className = "star";
      star.style.top = Math.random() * window.innerHeight + "px";
      star.style.left = Math.random() * window.innerWidth + "px";
      const size = Math.random() * 2 + 1;
      star.style.width = size + "px";
      star.style.height = size + "px";
      star.style.animationDuration = (Math.random() * 3 + 1) + "s";
      document.body.appendChild(star);
      stars.push(star);
    }

    return () => {
      stars.forEach(star => document.body.removeChild(star));
    };
  }, []);

  return (
    <>
      <Header />
      <Home />
      <Skills />
      <Projects />
      <Contacts />
    </>
  );
}

export default App;
