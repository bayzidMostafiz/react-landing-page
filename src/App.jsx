import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./App.css";
import Header from "./components/Header";
import HeroSlider from "./components/HeroSlider";
import Shape from "./components/Shape";
import AboutSection from "./components/About";
import ServiceSection from "./components/Services";
import SkillSection from "./components/Skils";
import CounterSection from "./components/Counter";
import ProcessSection from "./components/Process";
import ProjectSection from "./components/Project";


function App() {
  const [count, setCount] = useState(0);

  return (
    <>
     
      <Header />
     
       <HeroSlider />
       <Shape />
       <AboutSection />
       <ServiceSection />
       <SkillSection />
       <CounterSection />
       <ProcessSection />
       <ProjectSection />
      
    </>
  );
}

export default App;
