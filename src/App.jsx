import Header from "./components/Header/Header";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import RecentCases from "./components/Recent/RecentCases";
import ExperienceSection from "./components/ExperienceSection/ExperienceSection";

function App() {
  return (
    <>
      <Header />
      <About />
      <RecentCases/>
      <ExperienceSection/>
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
