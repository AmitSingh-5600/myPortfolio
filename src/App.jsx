import About from "./components/About";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import SkillsCard from "./components/SkilsCard";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <SkillsCard />
      <About />
      <Projects />
    </>
  );
}

export default App;
